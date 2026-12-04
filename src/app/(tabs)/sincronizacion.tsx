import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import {
  inicializarBaseDatosLocal,
  obtenerDiagnosticoOffline,
} from '@/core/offline/base-datos';
import { BotonInstitucional } from '@/shared/components/BotonInstitucional';
import { ContenedorPantalla } from '@/shared/components/ContenedorPantalla';
import { EncabezadoPantalla } from '@/shared/components/EncabezadoPantalla';
import { InsigniaEstado } from '@/shared/components/InsigniaEstado';
import { TarjetaInstitucional } from '@/shared/components/TarjetaInstitucional';
import { useEstadoRed } from '@/shared/hooks/useEstadoRed';
import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Tipografia } from '@/shared/theme/espaciado';

/**
 * Pantalla de diagnóstico de conectividad y sincronización offline.
 * Permite al usuario saber siempre si sus cambios están respaldados en la nube
 * o pendientes en la base local SQLite.
 */
export default function PantallaSincronizacion() {
  const red = useEstadoRed();
  const [diagnostico, setDiagnostico] = useState(() =>
    obtenerDiagnosticoOffline()
  );
  const [verificando, setVerificando] = useState(false);

  async function manejarVerificacion() {
    setVerificando(true);
    try {
      await red.recargar();
      setDiagnostico(inicializarBaseDatosLocal());
    } finally {
      setVerificando(false);
    }
  }

  return (
    <ContenedorPantalla>
      <EncabezadoPantalla
        etiquetaSuperior="Funcionamiento offline"
        titulo="Estado y sincronización"
        subtitulo="Supervisión de la conexión a Internet y del motor local SQLite (PowerSync + OP-SQLite)."
      />

      <TarjetaInstitucional titulo="Conectividad del dispositivo">
        <View style={estilos.fila}>
          <Text style={estilos.etiqueta}>Red disponible</Text>
          <InsigniaEstado
            etiqueta={red.conectado ? 'Conectado' : 'Sin conexión'}
            tipo={red.conectado ? 'exito' : 'advertencia'}
          />
        </View>
        <View style={estilos.fila}>
          <Text style={estilos.etiqueta}>Acceso a Internet</Text>
          <InsigniaEstado
            etiqueta={red.internetAlcanzable ? 'Alcanzable' : 'No verificado'}
            tipo={red.internetAlcanzable ? 'exito' : 'neutro'}
          />
        </View>
        <View style={estilos.fila}>
          <Text style={estilos.etiqueta}>Tipo de red</Text>
          <Text style={estilos.valor}>
            {red.tipoConexion ?? 'Desconocido'}
          </Text>
        </View>
      </TarjetaInstitucional>

      <TarjetaInstitucional
        titulo="Motor local SQLite + PowerSync"
        subtitulo="Nota técnica: la sincronización completa se activará y probará en la Etapa 2 al enlazar tu instancia de PowerSync en un Development Build.">
        <InsigniaEstado
          etiqueta={`Estado: ${diagnostico.estado}`}
          tipo={
            diagnostico.estado === 'listo_local' ? 'exito' : 'advertencia'
          }
        />
        <Text style={estilos.mensaje}>{diagnostico.mensaje}</Text>
        <BotonInstitucional
          titulo="Volver a verificar estado"
          onPress={manejarVerificacion}
          cargando={verificando}
          variante="secundario"
        />
      </TarjetaInstitucional>

      <TarjetaInstitucional
        variante="crema"
        titulo="Reglas de operación offline">
        <Text style={estilos.mensaje}>
          • Los identificadores se generan localmente con UUID v4 para evitar registros duplicados al reconectar.{'\n'}
          • La consulta de datos sincronizados y la toma de asistencia operarán sin Internet.{'\n'}
          • Las anulaciones financieras, aprobaciones críticas y descargas de PDFs privados requerirán conexión y validación del servidor.
        </Text>
      </TarjetaInstitucional>
    </ContenedorPantalla>
  );
}

const estilos = StyleSheet.create({
  fila: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  etiqueta: {
    ...Tipografia.cuerpoNegrita,
    color: ColoresInstitucionales.negro,
  },
  valor: {
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.grisTextoSecundario,
  },
  mensaje: {
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.grisTextoSecundario,
    lineHeight: 21,
  },
});
