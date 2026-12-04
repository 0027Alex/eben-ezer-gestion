import { StyleSheet, Text, View } from 'react-native';

import { CATALOGO_MODULOS } from '@/features/catalogo-modulos';
import { ContenedorPantalla } from '@/shared/components/ContenedorPantalla';
import { EncabezadoPantalla } from '@/shared/components/EncabezadoPantalla';
import { InsigniaEstado } from '@/shared/components/InsigniaEstado';
import { TarjetaInstitucional } from '@/shared/components/TarjetaInstitucional';
import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Tipografia } from '@/shared/theme/espaciado';

function etiquetaOffline(
  nivel: 'completo' | 'parcial' | 'solo_lectura_o_online'
): string {
  switch (nivel) {
    case 'completo':
      return 'Offline-first';
    case 'parcial':
      return 'Offline parcial';
    case 'solo_lectura_o_online':
      return 'Requiere validación en línea';
  }
}

/**
 * Catálogo de los 11 módulos del sistema (A-K).
 * Informa claramente en qué etapa se desarrollará cada módulo.
 */
export default function PantallaModulos() {
  return (
    <ContenedorPantalla>
      <EncabezadoPantalla
        etiquetaSuperior="Mapa del sistema"
        titulo="Módulos institucionales"
        subtitulo="Construcción progresiva por etapas para garantizar estabilidad, seguridad RLS y pruebas reales."
      />

      {CATALOGO_MODULOS.map((modulo) => (
        <TarjetaInstitucional key={modulo.codigo}>
          <View style={estilos.cabeceraModulo}>
            <View style={estilos.circuloClave}>
              <Text style={estilos.textoClave}>{modulo.clave}</Text>
            </View>
            <View style={estilos.tituloContenedor}>
              <Text style={estilos.tituloModulo}>{modulo.titulo}</Text>
              <Text style={estilos.etapaTexto}>{modulo.etapa}</Text>
            </View>
            <InsigniaEstado
              etiqueta={
                modulo.estado === 'fundacion_en_curso'
                  ? 'En fundación'
                  : 'Planificado'
              }
              tipo={
                modulo.estado === 'fundacion_en_curso' ? 'info' : 'neutro'
              }
            />
          </View>

          <Text style={estilos.resumen}>{modulo.resumen}</Text>

          <View style={estilos.pieModulo}>
            <InsigniaEstado
              etiqueta={etiquetaOffline(modulo.soporteOffline)}
              tipo={
                modulo.soporteOffline === 'completo'
                  ? 'exito'
                  : modulo.soporteOffline === 'parcial'
                    ? 'info'
                    : 'advertencia'
              }
            />
          </View>
        </TarjetaInstitucional>
      ))}
    </ContenedorPantalla>
  );
}

const estilos = StyleSheet.create({
  cabeceraModulo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Espaciado.sm,
  },
  circuloClave: {
    width: 34,
    height: 34,
    borderRadius: 8,
    backgroundColor: ColoresInstitucionales.azulProfundo,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textoClave: {
    ...Tipografia.cuerpoNegrita,
    color: ColoresInstitucionales.blanco,
  },
  tituloContenedor: {
    flex: 1,
    gap: 2,
  },
  tituloModulo: {
    ...Tipografia.subtituloSeccion,
    color: ColoresInstitucionales.negro,
  },
  etapaTexto: {
    ...Tipografia.etiqueta,
    color: ColoresInstitucionales.grisTextoSuave,
  },
  resumen: {
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.grisTextoSecundario,
  },
  pieModulo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
});
