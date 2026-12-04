import 'react-native-url-polyfill/auto';
import '@azure/core-asynciterator-polyfill';

import { Stack } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';

import { inicializarBaseDatosLocal } from '@/core/offline/base-datos';
import { ColoresInstitucionales } from '@/shared/theme/colores';

SplashScreen.preventAutoHideAsync();

/**
 * Layout raíz de Eben Ezer | Gestión Integral.
 *
 * Responsabilidades:
 * 1. Cargar los polyfills globales requeridos por Supabase y PowerSync antes
 *    de montar cualquier pantalla.
 * 2. Inicializar de forma segura el motor local SQLite (PowerSync + OP-SQLite).
 * 3. Ocultar la pantalla de bienvenida una vez montada la navegación principal.
 */
export default function LayoutRaiz() {
  useEffect(() => {
    inicializarBaseDatosLocal();
    void SplashScreen.hideAsync();
  }, []);

  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerShown: false,
          contentStyle: {
            backgroundColor: ColoresInstitucionales.cremaFondo,
          },
        }}>
        <Stack.Screen name="(tabs)" />
      </Stack>
    </>
  );
}
