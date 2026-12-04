# Roles y Permisos — Eben Ezer | Gestión Integral

## 1. Principio fundamental de seguridad

Ninguna regla de acceso depende únicamente de ocultar botones o pantallas en la aplicación móvil. **Toda autorización se valida en PostgreSQL mediante Row Level Security (RLS)** apoyada en la función `public.usuario_tiene_permiso(p_modulo, p_accion)` definida en `supabase/migrations/0001_esquema_base_seguridad.sql`.

---

## 2. Sistema de acceso cerrado (sin registro público)

El registro abierto en Supabase Auth permanecerá deshabilitado. El flujo oficial será:

1. Un **Administrador general** o autoridad autorizada genera una invitación en `public.invitaciones` indicando el correo y el rol asignado.
2. El sistema entrega un enlace o código temporal con fecha de expiración.
3. Una función segura de servidor (Edge Function en Etapa 1) valida el `token_hash` vigente, crea/activa el usuario en `auth.users` y crea su fila en `public.perfiles_usuario` con el rol indicado.
4. Si un usuario es desactivado (`activo = FALSE`), `public.usuario_tiene_permiso()` devuelve `false` de inmediato en todas las consultas y sincronizaciones.

---

## 3. Roles institucionales base

| Código de rol | Rol | Alcance principal |
| :--- | :--- | :--- |
| `administrador_general` | Administrador general | Usuarios, invitaciones, roles, permisos, auditoría y respaldos. |
| `pastor` | Pastor / Autoridad autorizada | Supervisión general, aprobaciones institucionales y reportes. |
| `coordinador` | Coordinador | Coordinación de actividades, eventos y cultos. |
| `secretario` | Secretario | Actas, reuniones, acuerdos, membresía y documentos oficiales. |
| `tesorero` | Tesorero | Cuentas, presupuestos, ingresos/egresos, anulaciones y balances. |
| `director_ministerio` | Director de ministerio | Gestión de su propio ministerio, integrantes y actividades. |
| `miembro` | Miembro | Consulta limitada a su perfil, calendario general y avisos aprobados. |

---

## 4. Acciones granulares contempladas

Cada módulo del sistema evaluará 6 acciones independientes en la tabla `public.permisos`:

1. `consultar`: ver registros permitidos según alcance del rol.
2. `crear`: registrar nuevos elementos (ej. asistencia, solicitud de anuncio).
3. `editar`: modificar información autorizada (nunca borrar movimientos financieros).
4. `archivar`: pasar registros a estado inactivo/archivado sin destruir historial.
5. `aprobar`: autorizar presupuestos, publicaciones o resoluciones.
6. `exportar`: generar reportes en PDF o Excel.
