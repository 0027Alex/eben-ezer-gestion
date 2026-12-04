import type { ReactNode } from 'react';
import { ScrollView, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { ColoresInstitucionales } from '@/shared/theme/colores';
import { ANCHO_MAXIMO_CONTENIDO, Espaciado } from '@/shared/theme/espaciado';

interface ContenedorPantallaProps {
  children: ReactNode;
  conScroll?: boolean;
}

/**
 * Contenedor estándar para todas las pantallas del sistema.
 * Garantiza márgenes seguros (notch/barra inferior), fondo crema institucional
 * y ancho máximo legible en tablets y pantallas grandes.
 */
export function ContenedorPantalla({
  children,
  conScroll = true,
}: ContenedorPantallaProps) {
  return (
    <SafeAreaView style={estilos.areaSegura} edges={['top', 'left', 'right']}>
      {conScroll ? (
        <ScrollView
          contentContainerStyle={estilos.scrollContenido}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}>
          <View style={estilos.columnaCentral}>{children}</View>
        </ScrollView>
      ) : (
        <View style={[estilos.scrollContenido, estilos.sinScroll]}>
          <View style={estilos.columnaCentral}>{children}</View>
        </View>
      )}
    </SafeAreaView>
  );
}

const estilos = StyleSheet.create({
  areaSegura: {
    flex: 1,
    backgroundColor: ColoresInstitucionales.cremaFondo,
  },
  scrollContenido: {
    paddingHorizontal: Espaciado.lg,
    paddingTop: Espaciado.md,
    paddingBottom: Espaciado.xxl,
    alignItems: 'center',
  },
  sinScroll: {
    flex: 1,
  },
  columnaCentral: {
    width: '100%',
    maxWidth: ANCHO_MAXIMO_CONTENIDO,
    gap: Espaciado.md,
  },
});
