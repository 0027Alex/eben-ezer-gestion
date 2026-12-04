import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
} from 'react-native';

import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Radios, Tipografia } from '@/shared/theme/espaciado';

interface BotonInstitucionalProps {
  titulo: string;
  onPress: () => void;
  variante?: 'primario' | 'secundario';
  cargando?: boolean;
  deshabilitado?: boolean;
}

/**
 * Botón institucional sólido o con contorno, con soporte nativo para estado
 * de carga (`cargando`) y prevención de doble pulsación.
 */
export function BotonInstitucional({
  titulo,
  onPress,
  variante = 'primario',
  cargando = false,
  deshabilitado = false,
}: BotonInstitucionalProps) {
  const estaInactivo = cargando || deshabilitado;
  const esPrimario = variante === 'primario';

  return (
    <Pressable
      onPress={onPress}
      disabled={estaInactivo}
      accessibilityRole="button"
      style={({ pressed }) => [
        estilos.boton,
        esPrimario ? estilos.primario : estilos.secundario,
        pressed && !estaInactivo && estilos.presionado,
        estaInactivo && estilos.deshabilitado,
      ]}>
      {cargando ? (
        <ActivityIndicator
          size="small"
          color={
            esPrimario
              ? ColoresInstitucionales.blanco
              : ColoresInstitucionales.azulProfundo
          }
        />
      ) : (
        <Text
          style={[
            estilos.texto,
            esPrimario ? estilos.textoPrimario : estilos.textoSecundario,
          ]}>
          {titulo}
        </Text>
      )}
    </Pressable>
  );
}

const estilos = StyleSheet.create({
  boton: {
    minHeight: 46,
    borderRadius: Radios.md,
    paddingHorizontal: Espaciado.lg,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  primario: {
    backgroundColor: ColoresInstitucionales.azulProfundo,
    borderColor: ColoresInstitucionales.azulProfundo,
  },
  secundario: {
    backgroundColor: ColoresInstitucionales.blanco,
    borderColor: ColoresInstitucionales.azulProfundo,
  },
  presionado: {
    opacity: 0.85,
  },
  deshabilitado: {
    opacity: 0.55,
  },
  texto: {
    ...Tipografia.cuerpoNegrita,
  },
  textoPrimario: {
    color: ColoresInstitucionales.blanco,
  },
  textoSecundario: {
    color: ColoresInstitucionales.azulProfundo,
  },
});
