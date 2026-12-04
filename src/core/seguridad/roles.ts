/**
 * Definición de roles institucionales y permisos granulares del sistema.
 *
 * IMPORTANTE DE SEGURIDAD:
 * Este archivo define los tipos y etiquetas de referencia para la interfaz móvil.
 * La autorización real se hace cumplir siempre en PostgreSQL mediante políticas
 * Row Level Security (RLS), nunca confiando únicamente en el cliente.
 */

export type CodigoRol =
  | 'administrador_general'
  | 'pastor'
  | 'coordinador'
  | 'secretario'
  | 'tesorero'
  | 'director_ministerio'
  | 'miembro';

export type AccionPermiso =
  | 'consultar'
  | 'crear'
  | 'editar'
  | 'archivar'
  | 'aprobar'
  | 'exportar';

export type CodigoModulo =
  | 'miembros'
  | 'ministerios'
  | 'directivas'
  | 'actividades'
  | 'cultos_asistencia'
  | 'finanzas'
  | 'secretaria'
  | 'documentos'
  | 'reportes'
  | 'comunicaciones'
  | 'administracion';

export interface DefinicionRol {
  codigo: CodigoRol;
  nombre: string;
  descripcion: string;
}

export const ROLES_BASE: readonly DefinicionRol[] = [
  {
    codigo: 'administrador_general',
    nombre: 'Administrador general',
    descripcion: 'Configuración técnica, usuarios, roles, permisos y auditoría.',
  },
  {
    codigo: 'pastor',
    nombre: 'Pastor / Autoridad autorizada',
    descripcion: 'Supervisión pastoral, aprobaciones institucionales y consulta global.',
  },
  {
    codigo: 'coordinador',
    nombre: 'Coordinador',
    descripcion: 'Articulación operativa de actividades, cultos y ministerios.',
  },
  {
    codigo: 'secretario',
    nombre: 'Secretario',
    descripcion: 'Actas, acuerdos, resoluciones, membresía y documentos oficiales.',
  },
  {
    codigo: 'tesorero',
    nombre: 'Tesorero',
    descripcion: 'Gestión financiera auditable, presupuestos y reportes contables.',
  },
  {
    codigo: 'director_ministerio',
    nombre: 'Director de ministerio',
    descripcion: 'Gestión interna, integrantes y actividades de su ministerio.',
  },
  {
    codigo: 'miembro',
    nombre: 'Miembro',
    descripcion: 'Acceso limitado a información general, actividades y su perfil.',
  },
] as const;

export const ACCIONES_PERMISO: readonly {
  codigo: AccionPermiso;
  etiqueta: string;
}[] = [
  { codigo: 'consultar', etiqueta: 'Consultar' },
  { codigo: 'crear', etiqueta: 'Crear' },
  { codigo: 'editar', etiqueta: 'Editar' },
  { codigo: 'archivar', etiqueta: 'Archivar' },
  { codigo: 'aprobar', etiqueta: 'Aprobar' },
  { codigo: 'exportar', etiqueta: 'Exportar' },
] as const;
