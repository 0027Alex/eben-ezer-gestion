import { StyleSheet, Text, View } from 'react-native';

import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Tipografia } from '@/shared/theme/espaciado';

interface EncabezadoPantallaProps {
  titulo: string;
  subtitulo?: string;
  etiquetaSuperior?: string;
}

/**
 * Encabezado institucional sobrio utilizado en la parte superior de cada vista.
 */
export function EncabezadoPantalla({
  titulo,
  subtitulo,
  etiquetaSuperior,
}: EncabezadoPantallaProps) {
  return (
    <View style={estilos.contenedor}>
      {etiquetaSuperior ? (
        <Text style={estilos.etiquetaSuperior}>{etiquetaSuperior}</Text>
      ) : null}
      <Text style={estilos.titulo}>{titulo}</Text>
      {subtitulo ? <Text style={estilos.subtitulo}>{subtitulo}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: Espaciado.xs,
    paddingBottom: Espaciado.xs,
  },
  etiquetaSuperior: {
    ...Tipografia.etiqueta,
    color: ColoresInstitucionales.azulInstitucional,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
  },
  titulo: {
    ...Tipografia.tituloPantalla,
    color: ColoresInstitucionales.negro,
  },
  subtitulo: {
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.grisTextoSecundario,
  },
});
