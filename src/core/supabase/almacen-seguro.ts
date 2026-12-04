import AsyncStorage from '@react-native-async-storage/async-storage';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

/**
 * Límite conservador por fragmento en bytes/caracteres para `expo-secure-store`.
 * Android Keystore e iOS Keychain recomiendan mantener cada entrada debajo de ~2 KB.
 */
const TAMANO_FRAGMENTO = 1800;

function claveConteo(clave: string): string {
  return `${clave}__cantidad_fragmentos`;
}

function claveFragmento(clave: string, indice: number): string {
  return `${clave}__fragmento_${indice}`;
}

async function eliminarFragmentosNativos(clave: string): Promise<void> {
  const conteoCrudo = await SecureStore.getItemAsync(claveConteo(clave));
  const conteo = conteoCrudo ? Number.parseInt(conteoCrudo, 10) : 0;

  if (Number.isFinite(conteo) && conteo > 0) {
    for (let i = 0; i < conteo; i += 1) {
      await SecureStore.deleteItemAsync(claveFragmento(clave, i));
    }
  }

  await SecureStore.deleteItemAsync(claveConteo(clave));
  await SecureStore.deleteItemAsync(clave);
}

/**
 * Adaptador de almacenamiento seguro para los tokens de sesión de Supabase Auth.
 *
 * - En Android e iOS utiliza `expo-secure-store` (almacenamiento cifrado por el
 *   sistema operativo), dividiendo valores largos en fragmentos para evitar
 *   el límite de 2048 bytes por entrada.
 * - En Web utiliza `AsyncStorage` únicamente cuando existe `window` (evitando
 *   errores durante renderizado estático SSR).
 */
export const almacenSeguroSesion = {
  async getItem(clave: string): Promise<string | null> {
    try {
      if (Platform.OS === 'web') {
        if (typeof window === 'undefined') {
          return null;
        }
        return await AsyncStorage.getItem(clave);
      }

      const conteoCrudo = await SecureStore.getItemAsync(claveConteo(clave));
      if (!conteoCrudo) {
        return await SecureStore.getItemAsync(clave);
      }

      const conteo = Number.parseInt(conteoCrudo, 10);
      if (!Number.isFinite(conteo) || conteo <= 0) {
        return null;
      }

      const fragmentos: string[] = [];
      for (let i = 0; i < conteo; i += 1) {
        const parte = await SecureStore.getItemAsync(claveFragmento(clave, i));
        if (parte === null) {
          return null;
        }
        fragmentos.push(parte);
      }

      return fragmentos.join('');
    } catch {
      return null;
    }
  },

  async setItem(clave: string, valor: string): Promise<void> {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined') {
        return;
      }
      await AsyncStorage.setItem(clave, valor);
      return;
    }

    await eliminarFragmentosNativos(clave);

    if (valor.length <= TAMANO_FRAGMENTO) {
      await SecureStore.setItemAsync(clave, valor);
      return;
    }

    const totalFragmentos = Math.ceil(valor.length / TAMANO_FRAGMENTO);
    for (let i = 0; i < totalFragmentos; i += 1) {
      const inicio = i * TAMANO_FRAGMENTO;
      const fragmento = valor.slice(inicio, inicio + TAMANO_FRAGMENTO);
      await SecureStore.setItemAsync(claveFragmento(clave, i), fragmento);
    }
    await SecureStore.setItemAsync(claveConteo(clave), String(totalFragmentos));
  },

  async removeItem(clave: string): Promise<void> {
    if (Platform.OS === 'web') {
      if (typeof window === 'undefined') {
        return;
      }
      await AsyncStorage.removeItem(clave);
      return;
    }

    await eliminarFragmentosNativos(clave);
  },
};
