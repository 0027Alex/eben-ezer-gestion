# Funcionamiento Offline y Sincronización — Eben Ezer | Gestión Integral

> **Estado actual (Etapa 0):** Se ha instalado `@powersync/react-native` (`^2.4.1`) junto con `@op-engineering/op-sqlite` (`^18.2.5`) y se ha creado la base del esquema local (`src/core/offline/esquema.ts`) y el inicializador seguro (`src/core/offline/base-datos.ts`). **La sincronización real con la nube aún no está activa ni probada**; se conectará y probará en la **Etapa 2** utilizando una instancia PowerSync y un Expo Development Build.

---

## 1. Arquitectura Offline-First

1. **Lectura rápida local:** Las pantallas consultan SQLite en el teléfono mediante PowerSync, lo que permite respuesta inmediata incluso sin señal en el templo o zonas con cobertura inestable.
2. **Escritura en cola local:** Cuando el usuario crea o actualiza un registro permitido sin Internet, PowerSync guarda la mutación en SQLite y la coloca en una cola ordenada de subida (`CRUD queue`).
3. **Prevención de registros duplicados:** Cada nuevo registro genera su `UUID v4` en el dispositivo antes de guardarse. Si la subida se interrumpe y se reintenta al volver la conexión, PostgreSQL identifica el mismo `id` y evita duplicados.
4. **Sincronización incremental:** Al recuperarse la red, el conector de PowerSync sube la cola local hacia Supabase (respetando RLS) y descarga únicamente los cambios nuevos autorizados para el usuario según las **Sync Rules**.

---

## 2. Matriz realista de operación offline

No todas las operaciones deben ejecutarse sin conexión por razones de integridad y seguridad:

| Categoría | Ejemplos de operaciones | Estrategia |
| :--- | :--- | :--- |
| **Offline-first completo** | Consulta de miembros, ministerios, calendario, registro de cultos y toma de asistencia | Lectura y creación local en SQLite con sincronización posterior |
| **Offline parcial** | Borradores de actas o solicitudes de anuncios | Guardado local como borrador; aprobación oficial requiere conexión |
| **En línea obligatorio** | Anulaciones/correcciones financieras críticas, creación de invitaciones, cambio de roles/permisos, descarga de PDFs nuevos | Requiere conectividad y validación directa en Supabase/PostgreSQL |

---

## 3. Manejo de conflictos y estado visible

- La pestaña **Sincronización** (`src/app/(tabs)/sincronizacion.tsx`) y el indicador del panel principal muestran en todo momento si el dispositivo tiene red (`expo-network`) y el estado del motor SQLite local.
- En Etapa 2 se añadirá el contador de operaciones pendientes por subir, la última fecha de sincronización exitosa y reglas explícitas de resolución de conflictos (*last-write-wins* por columna o bloqueo en servidor para campos financieros/aprobados).
