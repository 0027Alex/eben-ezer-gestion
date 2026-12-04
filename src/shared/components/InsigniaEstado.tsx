import { StyleSheet, Text, View } from 'react-native';

import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Radios, Tipografia } from '@/shared/theme/espaciado';

export type TipoInsignia = 'exito' | 'advertencia' | 'error' | 'info' | 'neutro';

interface InsigniaEstadoProps {
  etiqueta: string;
  tipo?: TipoInsignia;
}

const PALETA_POR_TIPO: Record<
  TipoInsignia,
  { fondo: string; texto: string }
> = {
  exito: {
    fondo: ColoresInstitucionales.exitoFondo,
    texto: ColoresInstitucionales.exitoTexto,
  },
  advertencia: {
    fondo: ColoresInstitucionales.advertenciaFondo,
    texto: ColoresInstitucionales.advertenciaTexto,
  },
  error: {
    fondo: ColoresInstitucionales.errorFondo,
    texto: ColoresInstitucionales.errorTexto,
  },
  info: {
    fondo: ColoresInstitucionales.infoFondo,
    texto: ColoresInstitucionales.infoTexto,
  },
  neutro: {
    fondo: ColoresInstitucionales.grisSuperficie,
    texto: ColoresInstitucionales.grisTextoSecundario,
  },
};

/**
 * Etiqueta compacta para comunicar estados del sistema (conectividad,
 * etapa de módulo, estado de sincronización o permisos).
 */
export function InsigniaEstado({
  etiqueta,
  tipo = 'neutro',
}: InsigniaEstadoProps) {
  const paleta = PALETA_POR_TIPO[tipo];

  return (
    <View style={[estilos.insignia, { backgroundColor: paleta.fondo }]}>
      <Text style={[estilos.texto, { color: paleta.texto }]}>{etiqueta}</Text>
    </View>
  );
}

const estilos = StyleSheet.create({
  insignia: {
    alignSelf: 'flex-start',
    paddingHorizontal: Espaciado.sm,
    paddingVertical: Espaciado.xs,
    borderRadius: Radios.completo,
  },
  texto: {
    ...Tipografia.etiqueta,
    fontWeight: '600',
  },
});
