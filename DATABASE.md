# Estructura de Base de Datos — Eben Ezer | Gestión Integral

## 1. Motor y principios de diseño

- **Motor central:** PostgreSQL gestionado en Supabase.
- **Base local en dispositivo:** SQLite mediante `@op-engineering/op-sqlite` y PowerSync.
- **Identificadores primarios:** `UUID v4` (`gen_random_uuid()` en PostgreSQL y `expo-crypto` en cliente cuando se creen registros offline) para prevenir colisiones o duplicados al sincronizar.
- **Trazabilidad e integridad:**
  - Las tablas sensibles (finanzas, auditoría, actas) **no permiten borrado físico (`DELETE`)**.
  - Las correcciones contables se registran mediante estados de anulación y contra-asientos vinculados al movimiento original.
  - Los datos personales, de contacto y de menores de edad se protegerán mediante RLS estricta por rol y ministerio asignado.

---

## 2. Migración inicial creada (`supabase/migrations/0001_esquema_base_seguridad.sql`)

> **Nota:** Este archivo SQL está preparado en el repositorio y se ejecutará en Etapa 1 al enlazar el proyecto de Supabase.

### Tablas de Etapa 1 (Núcleo de seguridad)

1. **`public.roles`**
   - Catálogo de los 7 roles institucionales (`administrador_general`, `pastor`, `coordinador`, `secretario`, `tesorero`, `director_ministerio`, `miembro`).
2. **`public.permisos`**
   - Matriz de capacidades por `modulo` y `accion` (`consultar`, `crear`, `editar`, `archivar`, `aprobar`, `exportar`).
3. **`public.rol_permisos`**
   - Relación muchos-a-muchos que permite configurar permisos granulares por rol.
4. **`public.perfiles_usuario`**
   - Perfil institucional vinculado 1:1 a `auth.users(id)` (`ON DELETE RESTRICT`). Contiene `nombre_completo`, `correo`, `rol_id` y `activo`.
5. **`public.invitaciones`**
   - Invitaciones cerradas emitidas por usuarios autorizados (`correo`, `rol_id`, `token_hash`, `estado`, `invitado_por`, `expira_en`, `aceptado_en`).
6. **`public.auditoria_eventos`**
   - Bitácora de solo inserción (`actor_perfil_id`, `modulo`, `accion`, `entidad`, `entidad_id`, `detalle` JSONB, `creado_en`). Sin políticas RLS de `UPDATE` ni `DELETE`.

---

## 3. Tablas planificadas para etapas posteriores

- **Etapa 3 (Módulos A, B, C):** `familias`, `miembros`, `relaciones_familiares`, `visitantes`, `ministerios`, `ministerio_integrantes`, `directivas`, `directiva_cargos`.
- **Etapa 4 (Módulos D, E):** `actividades`, `cultos`, `asistencias_culto`, `asistencias_ministerio`.
- **Etapa 5 (Módulo F):** `cuentas_cajas`, `categorias_financieras`, `presupuestos`, `movimientos_financieros` (inmutable), `anulaciones_financieras`.
- **Etapa 6 (Módulos G, H, J):** `reuniones`, `actas`, `acuerdos`, `seguimiento_acuerdos`, `documentos_institucionales`, `solicitudes_comunicacion`.
