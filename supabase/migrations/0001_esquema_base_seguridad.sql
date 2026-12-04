-- ============================================================================
-- MIGRACIÓN 0001: NÚCLEO DE SEGURIDAD, ROLES, PERMISOS, INVITACIONES Y AUDITORÍA
-- Proyecto: Eben Ezer | Gestión Integral (Iglesia Eben Ezer AD)
-- Motor: PostgreSQL (Supabase)
-- ============================================================================
-- Notas de diseño:
-- 1. No existe registro público abierto: las cuentas se activan mediante
--    invitaciones emitidas por usuarios autorizados.
-- 2. Toda autorización real vive en PostgreSQL mediante Row Level Security (RLS).
-- 3. Los registros de auditoría son de solo inserción (inmutables).
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. Catálogo de roles institucionales
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.roles (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  codigo TEXT NOT NULL UNIQUE,
  nombre TEXT NOT NULL,
  descripcion TEXT NOT NULL,
  es_sistema BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. Catálogo de permisos granulares (módulo + acción)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.permisos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  modulo TEXT NOT NULL,
  accion TEXT NOT NULL CHECK (
    accion IN ('consultar', 'crear', 'editar', 'archivar', 'aprobar', 'exportar')
  ),
  descripcion TEXT NOT NULL,
  UNIQUE (modulo, accion)
);

-- ----------------------------------------------------------------------------
-- 3. Matriz configurable rol <-> permiso
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.rol_permisos (
  rol_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE CASCADE,
  permiso_id UUID NOT NULL REFERENCES public.permisos(id) ON DELETE CASCADE,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (rol_id, permiso_id)
);

-- ----------------------------------------------------------------------------
-- 4. Perfiles de usuarios internos (enlazados a Supabase Auth)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.perfiles_usuario (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  usuario_auth_id UUID NOT NULL UNIQUE REFERENCES auth.users(id) ON DELETE RESTRICT,
  nombre_completo TEXT NOT NULL,
  correo TEXT NOT NULL UNIQUE,
  rol_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE RESTRICT,
  activo BOOLEAN NOT NULL DEFAULT TRUE,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  actualizado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. Sistema cerrado de invitaciones
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.invitaciones (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  correo TEXT NOT NULL,
  rol_id UUID NOT NULL REFERENCES public.roles(id) ON DELETE RESTRICT,
  token_hash TEXT NOT NULL UNIQUE,
  estado TEXT NOT NULL DEFAULT 'pendiente' CHECK (
    estado IN ('pendiente', 'aceptada', 'revocada', 'expirada')
  ),
  invitado_por UUID NOT NULL REFERENCES public.perfiles_usuario(id) ON DELETE RESTRICT,
  expira_en TIMESTAMPTZ NOT NULL,
  aceptado_en TIMESTAMPTZ,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 6. Bitácora inmutable de auditoría
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.auditoria_eventos (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  actor_perfil_id UUID REFERENCES public.perfiles_usuario(id) ON DELETE RESTRICT,
  modulo TEXT NOT NULL,
  accion TEXT NOT NULL,
  entidad TEXT NOT NULL,
  entidad_id UUID,
  detalle JSONB NOT NULL DEFAULT '{}'::JSONB,
  creado_en TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 7. Función auxiliar para validar permisos desde políticas RLS
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.usuario_tiene_permiso(
  p_modulo TEXT,
  p_accion TEXT
)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.perfiles_usuario pu
    JOIN public.rol_permisos rp ON rp.rol_id = pu.rol_id
    JOIN public.permisos p ON p.id = rp.permiso_id
    WHERE pu.usuario_auth_id = auth.uid()
      AND pu.activo = TRUE
      AND p.modulo = p_modulo
      AND p.accion = p_accion
  );
$$;

-- ----------------------------------------------------------------------------
-- 8. Activación obligatoria de Row Level Security (RLS)
-- ----------------------------------------------------------------------------
ALTER TABLE public.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.permisos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.rol_permisos ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.perfiles_usuario ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invitaciones ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.auditoria_eventos ENABLE ROW LEVEL SECURITY;

-- Catálogos de roles y permisos: lectura para usuarios autenticados activos
CREATE POLICY "roles_lectura_autenticados"
  ON public.roles FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.perfiles_usuario pu
      WHERE pu.usuario_auth_id = auth.uid() AND pu.activo = TRUE
    )
  );

CREATE POLICY "permisos_lectura_autenticados"
  ON public.permisos FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.perfiles_usuario pu
      WHERE pu.usuario_auth_id = auth.uid() AND pu.activo = TRUE
    )
  );

CREATE POLICY "rol_permisos_lectura_autenticados"
  ON public.rol_permisos FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.perfiles_usuario pu
      WHERE pu.usuario_auth_id = auth.uid() AND pu.activo = TRUE
    )
  );

-- Perfiles: cada usuario ve su propio perfil, o todos si tiene permiso en administración
CREATE POLICY "perfiles_lectura_propio_o_admin"
  ON public.perfiles_usuario FOR SELECT
  TO authenticated
  USING (
    usuario_auth_id = auth.uid()
    OR public.usuario_tiene_permiso('administracion', 'consultar')
  );

CREATE POLICY "perfiles_edicion_admin"
  ON public.perfiles_usuario FOR UPDATE
  TO authenticated
  USING (public.usuario_tiene_permiso('administracion', 'editar'))
  WITH CHECK (public.usuario_tiene_permiso('administracion', 'editar'));

-- Invitaciones: únicamente usuarios autorizados en administración
CREATE POLICY "invitaciones_lectura_admin"
  ON public.invitaciones FOR SELECT
  TO authenticated
  USING (public.usuario_tiene_permiso('administracion', 'consultar'));

CREATE POLICY "invitaciones_creacion_admin"
  ON public.invitaciones FOR INSERT
  TO authenticated
  WITH CHECK (public.usuario_tiene_permiso('administracion', 'crear'));

CREATE POLICY "invitaciones_edicion_admin"
  ON public.invitaciones FOR UPDATE
  TO authenticated
  USING (public.usuario_tiene_permiso('administracion', 'editar'))
  WITH CHECK (public.usuario_tiene_permiso('administracion', 'editar'));

-- Auditoría: lectura restringida; sin políticas de UPDATE ni DELETE (inmutable)
CREATE POLICY "auditoria_lectura_admin"
  ON public.auditoria_eventos FOR SELECT
  TO authenticated
  USING (public.usuario_tiene_permiso('administracion', 'consultar'));

-- ----------------------------------------------------------------------------
-- 9. Datos semilla de roles base
-- ----------------------------------------------------------------------------
INSERT INTO public.roles (codigo, nombre, descripcion)
VALUES
  ('administrador_general', 'Administrador general', 'Configuración técnica, usuarios, roles, permisos y auditoría.'),
  ('pastor', 'Pastor o autoridad autorizada', 'Supervisión pastoral, aprobaciones institucionales y consulta global.'),
  ('coordinador', 'Coordinador', 'Articulación operativa de actividades, cultos y ministerios.'),
  ('secretario', 'Secretario', 'Actas, acuerdos, resoluciones, membresía y documentos oficiales.'),
  ('tesorero', 'Tesorero', 'Gestión financiera auditable, presupuestos y reportes contables.'),
  ('director_ministerio', 'Director de ministerio', 'Gestión interna, integrantes y actividades de su ministerio.'),
  ('miembro', 'Miembro', 'Acceso limitado a información general, actividades y su perfil.')
ON CONFLICT (codigo) DO NOTHING;

-- Semilla de permisos de administración base
INSERT INTO public.permisos (modulo, accion, descripcion)
VALUES
  ('administracion', 'consultar', 'Consultar usuarios, roles y bitácora de auditoría'),
  ('administracion', 'crear', 'Crear invitaciones y configuraciones'),
  ('administracion', 'editar', 'Editar roles, permisos y estado de usuarios'),
  ('administracion', 'archivar', 'Desactivar usuarios o revocar invitaciones'),
  ('administracion', 'aprobar', 'Aprobar configuraciones críticas o respaldos'),
  ('administracion', 'exportar', 'Exportar reportes de auditoría y respaldos')
ON CONFLICT (modulo, accion) DO NOTHING;

-- Asignar todos los permisos de administración al rol administrador_general
INSERT INTO public.rol_permisos (rol_id, permiso_id)
SELECT r.id, p.id
FROM public.roles r
CROSS JOIN public.permisos p
WHERE r.codigo = 'administrador_general'
  AND p.modulo = 'administracion'
ON CONFLICT DO NOTHING;
