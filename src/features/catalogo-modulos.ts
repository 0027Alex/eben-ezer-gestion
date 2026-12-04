import type { CodigoModulo } from '@/core/seguridad/roles';

export type EstadoImplementacionModulo =
  | 'fundacion_en_curso'
  | 'planificado';

export interface DefinicionModuloSistema {
  clave: string;
  codigo: CodigoModulo;
  titulo: string;
  resumen: string;
  etapa: string;
  soporteOffline: 'completo' | 'parcial' | 'solo_lectura_o_online';
  estado: EstadoImplementacionModulo;
}

/**
 * Catálogo maestro de los 11 módulos definidos para Iglesia Eben Ezer AD.
 * Refleja con transparencia el estado real de cada módulo en el plan por etapas.
 */
export const CATALOGO_MODULOS: readonly DefinicionModuloSistema[] = [
  {
    clave: 'A',
    codigo: 'miembros',
    titulo: 'Miembros y congregación',
    resumen:
      'Registro de miembros, familias, visitantes, estado de membresía y búsqueda.',
    etapa: 'Etapa 3',
    soporteOffline: 'completo',
    estado: 'planificado',
  },
  {
    clave: 'B',
    codigo: 'ministerios',
    titulo: 'Ministerios y departamentos',
    resumen:
      'Objetivos, directores, integrantes, organización interna e historial.',
    etapa: 'Etapa 3',
    soporteOffline: 'completo',
    estado: 'planificado',
  },
  {
    clave: 'C',
    codigo: 'directivas',
    titulo: 'Directivas y cargos',
    resumen:
      'Asignación de cargos, períodos de servicio, responsables e historial.',
    etapa: 'Etapa 3',
    soporteOffline: 'parcial',
    estado: 'planificado',
  },
  {
    clave: 'D',
    codigo: 'actividades',
    titulo: 'Actividades y eventos',
    resumen:
      'Calendario general, agenda por ministerio, responsables y recordatorios.',
    etapa: 'Etapa 4',
    soporteOffline: 'completo',
    estado: 'planificado',
  },
  {
    clave: 'E',
    codigo: 'cultos_asistencia',
    titulo: 'Cultos y asistencia',
    resumen:
      'Registro de cultos, control de asistencia, participación y estadísticas.',
    etapa: 'Etapa 4',
    soporteOffline: 'completo',
    estado: 'planificado',
  },
  {
    clave: 'F',
    codigo: 'finanzas',
    titulo: 'Finanzas y tesorería',
    resumen:
      'Ingresos, egresos, diezmos, ofrendas, presupuestos y anulaciones auditables.',
    etapa: 'Etapa 5',
    soporteOffline: 'solo_lectura_o_online',
    estado: 'planificado',
  },
  {
    clave: 'G',
    codigo: 'secretaria',
    titulo: 'Secretaría',
    resumen:
      'Actas, reuniones, acuerdos, resoluciones, seguimiento e historial.',
    etapa: 'Etapa 6',
    soporteOffline: 'parcial',
    estado: 'planificado',
  },
  {
    clave: 'H',
    codigo: 'documentos',
    titulo: 'Documentos institucionales',
    resumen:
      'Reglamentos, informes, actas y formularios PDF en Storage privado.',
    etapa: 'Etapa 6',
    soporteOffline: 'solo_lectura_o_online',
    estado: 'planificado',
  },
  {
    clave: 'I',
    codigo: 'reportes',
    titulo: 'Reportes y estadísticas',
    resumen:
      'Indicadores mensuales/anuales y exportación profesional a PDF y Excel.',
    etapa: 'Etapa 7',
    soporteOffline: 'solo_lectura_o_online',
    estado: 'planificado',
  },
  {
    clave: 'J',
    codigo: 'comunicaciones',
    titulo: 'Comunicaciones',
    resumen:
      'Solicitudes de anuncios, publicaciones, calendario y flujo de aprobación.',
    etapa: 'Etapa 6',
    soporteOffline: 'parcial',
    estado: 'planificado',
  },
  {
    clave: 'K',
    codigo: 'administracion',
    titulo: 'Administración y configuración',
    resumen:
      'Usuarios por invitación, roles, permisos RLS, auditoría y respaldos.',
    etapa: 'Etapa 1 y 7',
    soporteOffline: 'solo_lectura_o_online',
    estado: 'fundacion_en_curso',
  },
] as const;
