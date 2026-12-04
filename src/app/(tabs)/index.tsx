import { StyleSheet, Text, View } from 'react-native';

import { ConfiguracionEntorno } from '@/core/config/entorno';
import { obtenerDiagnosticoOffline } from '@/core/offline/base-datos';
import { ROLES_BASE } from '@/core/seguridad/roles';
import { CATALOGO_MODULOS } from '@/features/catalogo-modulos';
import { ContenedorPantalla } from '@/shared/components/ContenedorPantalla';
import { EncabezadoPantalla } from '@/shared/components/EncabezadoPantalla';
import { InsigniaEstado } from '@/shared/components/InsigniaEstado';
import { TarjetaInstitucional } from '@/shared/components/TarjetaInstitucional';
import { useEstadoRed } from '@/shared/hooks/useEstadoRed';
import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Tipografia } from '@/shared/theme/espaciado';

/**
 * Panel principal de Eben Ezer | Gestión Integral.
 * Muestra el estado real de la plataforma (conexión, backend Supabase,
 * motor offline PowerSync y avance de las etapas de construcción).
 */
export default function PantallaInicio() {
  const red = useEstadoRed();
  const diagnosticoOffline = obtenerDiagnosticoOffline();

  return (
    <ContenedorPantalla>
      <EncabezadoPantalla
        etiquetaSuperior="Iglesia Eben Ezer AD · San Marcos, El Salvador"
        titulo="Eben Ezer | Gestión Integral"
        subtitulo="Sistema centralizado para la administración institucional, ministerial y financiera."
      />

      <TarjetaInstitucional
        variante="azul"
        titulo="Etapa 0 · Arquitectura base inicializada"
        subtitulo="Fundación técnica lista con Expo SDK 58, TypeScript estricto, diseño institucional y esquema inicial de seguridad.">
        <View style={estilos.filaInsignias}>
          <InsigniaEstado
            etiqueta={
              red.conectado ? 'Dispositivo en línea' : 'Dispositivo sin conexión'
            }
            tipo={red.conectado ? 'exito' : 'advertencia'}
          />
          <InsigniaEstado
            etiqueta={
              ConfiguracionEntorno.supabaseConfigurado
                ? 'Supabase enlazado'
                : 'Supabase pendiente (.env)'
            }
            tipo={ConfiguracionEntorno.supabaseConfigurado ? 'exito' : 'info'}
          />
        </View>
      </TarjetaInstitucional>

      <TarjetaInstitucional
        titulo="Estado de infraestructura"
        subtitulo="Verificación transparente de los servicios centrales antes de iniciar los módulos.">
        <View style={estilos.filaDato}>
          <Text style={estilos.claveDato}>Backend (Supabase)</Text>
          <InsigniaEstado
            etiqueta={
              ConfiguracionEntorno.supabaseConfigurado
                ? 'Configurado'
                : 'Pendiente de configurar'
            }
            tipo={
              ConfiguracionEntorno.supabaseConfigurado
                ? 'exito'
                : 'advertencia'
            }
          />
        </View>

        <View style={estilos.divisor} />

        <View style={estilos.filaDato}>
          <Text style={estilos.claveDato}>Motor Offline (PowerSync)</Text>
          <InsigniaEstado
            etiqueta={
              diagnosticoOffline.estado === 'listo_local'
                ? 'SQLite listo'
                : diagnosticoOffline.estado === 'requiere_development_build'
                  ? 'Requiere Dev Build'
                  : diagnosticoOffline.estado === 'no_soportado_web'
                    ? 'Solo móvil nativo'
                    : 'Pendiente'
            }
            tipo={
              diagnosticoOffline.estado === 'listo_local'
                ? 'exito'
                : 'advertencia'
            }
          />
        </View>

        <View style={estilos.divisor} />

        <View style={estilos.filaDato}>
          <Text style={estilos.claveDato}>Módulos planificados</Text>
          <Text style={estilos.valorDato}>
            {CATALOGO_MODULOS.length} módulos (A–K)
          </Text>
        </View>
      </TarjetaInstitucional>

      <TarjetaInstitucional
        variante="crema"
        titulo="Roles institucionales contemplados"
        subtitulo="Los permisos reales se aplicarán en PostgreSQL mediante Row Level Security (RLS) e invitaciones cerradas.">
        <View style={estilos.listaRoles}>
          {ROLES_BASE.map((rol) => (
            <View key={rol.codigo} style={estilos.itemRol}>
              <Text style={estilos.nombreRol}>{rol.nombre}</Text>
              <Text style={estilos.descripcionRol}>{rol.descripcion}</Text>
            </View>
          ))}
        </View>
      </TarjetaInstitucional>
    </ContenedorPantalla>
  );
}

const estilos = StyleSheet.create({
  filaInsignias: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Espaciado.sm,
  },
  filaDato: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: Espaciado.sm,
  },
  claveDato: {
    ...Tipografia.cuerpoNegrita,
    color: ColoresInstitucionales.negro,
    flex: 1,
  },
  valorDato: {
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.grisTextoSecundario,
  },
  divisor: {
    height: 1,
    backgroundColor: ColoresInstitucionales.grisBorde,
  },
  listaRoles: {
    gap: Espaciado.sm,
  },
  itemRol: {
    gap: 2,
    paddingVertical: Espaciado.xs,
    borderBottomWidth: 1,
    borderBottomColor: ColoresInstitucionales.grisBorde,
  },
  nombreRol: {
    ...Tipografia.cuerpoNegrita,
    color: ColoresInstitucionales.azulProfundo,
  },
  descripcionRol: {
    ...Tipografia.etiqueta,
    color: ColoresInstitucionales.grisTextoSecundario,
  },
});
