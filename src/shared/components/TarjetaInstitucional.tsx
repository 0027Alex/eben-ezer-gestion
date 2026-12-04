import type { ReactNode } from 'react';
import { StyleSheet, Text, View, type ViewStyle } from 'react-native';

import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Radios, Tipografia } from '@/shared/theme/espaciado';

interface TarjetaInstitucionalProps {
  titulo?: string;
  subtitulo?: string;
  variante?: 'blanco' | 'crema' | 'azul';
  children: ReactNode;
  estilo?: ViewStyle;
}

/**
 * Tarjeta base de la interfaz. Evita sombras excesivas o degradados;
 * utiliza bordes limpios y contraste institucional claro.
 */
export function TarjetaInstitucional({
  titulo,
  subtitulo,
  variante = 'blanco',
  children,
  estilo,
}: TarjetaInstitucionalProps) {
  const esAzul = variante === 'azul';

  return (
    <View
      style={[
        estilos.tarjeta,
        variante === 'blanco' && estilos.fondoBlanco,
        variante === 'crema' && estilos.fondoCrema,
        esAzul && estilos.fondoAzul,
        estilo,
      ]}>
      {titulo || subtitulo ? (
        <View style={estilos.cabecera}>
          {titulo ? (
            <Text style={[estilos.titulo, esAzul && estilos.textoBlanco]}>
              {titulo}
            </Text>
          ) : null}
          {subtitulo ? (
            <Text
              style={[
                estilos.subtitulo,
                esAzul && estilos.textoAzulClaro,
              ]}>
              {subtitulo}
            </Text>
          ) : null}
        </View>
      ) : null}
      {children}
    </View>
  );
}

const estilos = StyleSheet.create({
  tarjeta: {
    borderRadius: Radios.lg,
    borderWidth: 1,
    padding: Espaciado.lg,
    gap: Espaciado.md,
  },
  fondoBlanco: {
    backgroundColor: ColoresInstitucionales.blanco,
    borderColor: ColoresInstitucionales.grisBorde,
  },
  fondoCrema: {
    backgroundColor: ColoresInstitucionales.cremaSuperficie,
    borderColor: ColoresInstitucionales.grisBorde,
  },
  fondoAzul: {
    backgroundColor: ColoresInstitucionales.azulProfundo,
    borderColor: ColoresInstitucionales.azulProfundoOscuro,
  },
  cabecera: {
    gap: Espaciado.xs,
  },
  titulo: {
    ...Tipografia.subtituloSeccion,
    color: ColoresInstitucionales.negro,
  },
  subtitulo: {
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.grisTextoSecundario,
  },
  textoBlanco: {
    color: ColoresInstitucionales.blanco,
  },
  textoAzulClaro: {
    color: ColoresInstitucionales.azulSuave,
  },
});
