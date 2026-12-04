# Arquitectura del Sistema — Eben Ezer | Gestión Integral

## 1. Visión general

El sistema sigue una **arquitectura móvil offline-first en tres capas** respaldada por una base de datos central PostgreSQL:

1. **Capa de Presentación (`src/app/` y `src/shared/`)**:
   - Construida con **Expo Router** (navegación basada en archivos) y **React Native**.
   - Sigue una identidad visual institucional sobria: azul profundo (`#0F2A4A`), blanco, negro, gris y crema (`#FAF7F2`), sin degradados.
   - `src/app/` contiene únicamente rutas y pantallas; la lógica de negocio, clientes y utilidades viven fuera de `src/app/`.
2. **Capa de Núcleo e Infraestructura (`src/core/`)**:
   - `src/core/config/entorno.ts`: validación segura con Zod de variables `EXPO_PUBLIC_*`.
   - `src/core/supabase/`: cliente único de Supabase (`cliente.ts`) y adaptador de sesión fragmentado sobre `expo-secure-store` (`almacen-seguro.ts`) para proteger los tokens JWT en Keychain/Keystore del dispositivo.
   - `src/core/offline/`: esquema local SQLite (`esquema.ts`) e inicialización segura de `PowerSyncDatabase` (`base-datos.ts`).
   - `src/core/seguridad/`: tipos de roles y acciones de permiso.
3. **Capa de Datos y Seguridad en Servidor (`supabase/migrations/`)**:
   - **PostgreSQL** es la fuente única de verdad.
   - **Row Level Security (RLS)** hace cumplir todos los permisos en el servidor, evitando que una manipulación del frontend permita acceder o modificar registros no autorizados.
   - **Supabase Storage** alojará actas, reglamentos y documentos PDF en *buckets* privados con URLs firmadas por permiso.

---

## 2. Decisiones técnicas documentadas

### Decisión 1: Actualización a Expo SDK 58
- **Motivo:** Se actualizó el proyecto de SDK 57 a **Expo SDK 58** (`expo ^58.1.1`, `react-native 0.88.1`, `react 19.3.0`) para empatar con la versión instalada de Expo Go en iOS y facilitar las pruebas visuales tempranas. `npx expo-doctor` validó `20/20 checks passed`. Para la compilación nativa de `@op-engineering/op-sqlite` en Etapa 2 se usará Development Build.

### Decisión 2: `@powersync/react-native` v2.4.1 con `@op-engineering/op-sqlite` v18.2.5
- **Motivo:** Durante la comprobación de dependencias se verificó que `@powersync/react-native@2.4.1` integra directamente `@op-engineering/op-sqlite` (`>=17.1.0 <19.0.0`) y entra en conflicto con el paquete heredado `@powersync/op-sqlite` (`0.9.x`, que exigía `op-sqlite` v13–v15). Por ello se instaló `@powersync/react-native` + `@powersync/common` + `@op-engineering/op-sqlite` junto con `@azure/core-asynciterator-polyfill`.

### Decisión 3: Expo Development Builds en lugar de Expo Go
- **Motivo:** Expo Go solo ejecuta módulos nativos preempaquetados en su contenedor. Como `op-sqlite` compila SQLite y extensiones nativas de PowerSync en C++, se requiere un **Development Build** (local en Android o en la nube vía EAS Build para Android e iOS). Mientras tanto, `src/core/offline/base-datos.ts` captura de forma segura la ausencia del módulo nativo para que la interfaz no colapse si se inspecciona en web o Expo Go.

### Decisión 4: Almacenamiento cifrado fragmentado para sesiones
- **Motivo:** `expo-secure-store` tiene un límite recomendado de ~2048 bytes por clave en Android/iOS. Un JWT de Supabase con metadatos puede acercarse a ese límite. `src/core/supabase/almacen-seguro.ts` divide automáticamente valores largos en fragmentos seguros dentro de `SecureStore`.

---

## 3. Plan de construcción por etapas

- **Etapa 0 (Actual):** Fundación Expo + TypeScript, tema institucional, navegación base, clientes preparados y documentación inicial.
- **Etapa 1:** Proyecto Supabase, migración `0001_esquema_base_seguridad.sql`, autenticación por invitación cerrada y validación de políticas RLS.
- **Etapa 2:** Enlace real con instancia PowerSync, conector `uploadData` hacia Supabase y pruebas offline en Development Build.
- **Etapa 3:** Módulos A (Miembros y familias), B (Ministerios) y C (Directivas y cargos).
- **Etapa 4:** Módulos D (Actividades y eventos) y E (Cultos y asistencia offline-first).
- **Etapa 5:** Módulo F (Finanzas y tesorería inmutable con anulaciones auditables).
- **Etapa 6:** Módulos G (Secretaría), H (Documentos institucionales) y J (Comunicaciones).
- **Etapa 7:** Módulos I (Reportes PDF/Excel) y K (Administración avanzada, auditoría y respaldos).
