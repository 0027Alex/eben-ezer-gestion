# Registro de Cambios (Changelog) — Eben Ezer | Gestión Integral

Todos los cambios relevantes de cada etapa se documentan en este archivo.

## [0.1.1] - 2026-12-04 (Actualización a Expo SDK 58 y compatibilidad con Expo Go)

### Cambiado
- Actualización de Expo SDK 57 a **Expo SDK 58** (`expo ^58.1.1`, `react 19.3.0`, `react-native 0.88.1`, `expo-router ~58.0.34`, `eslint-config-expo ~58.0.4`, `@types/react ~19.3.0` y módulos `expo-* ~58.x`).
- Carga diferida segura de `@powersync/react-native` en `src/core/offline/base-datos.ts` e importación desde `@powersync/common` en `src/core/offline/esquema.ts` para evitar que Expo Go falle al evaluar `NativeModules.OPSQLite` al arrancar.

## [0.1.0] - 2026-12-04 (Etapa 0 — Fundación del proyecto)

### Agregado
- Inicialización del proyecto con **Expo SDK 57** (`expo ~57.0.34`), **React Native 0.86.3**, **Expo Router ~57.0.32** y **TypeScript** en modo estricto.
- Comprobación e instalación de dependencias compatibles: `@supabase/supabase-js`, `expo-secure-store`, `@react-native-async-storage/async-storage`, `react-native-url-polyfill`, `expo-network`, `expo-crypto`, `zod`, `lucide-react-native`, `react-native-svg`, `@powersync/react-native`, `@powersync/common`, `@op-engineering/op-sqlite` y `@azure/core-asynciterator-polyfill`.
- Identidad visual institucional en `src/shared/theme/` (azul profundo, blanco, negro, gris y crema, sin degradados) y componentes base reutilizables en `src/shared/components/`.
- Configuración segura de variables públicas (`src/core/config/entorno.ts` y `.env.example`), cliente Supabase con almacenamiento cifrado fragmentado (`src/core/supabase/`) y base inicial de PowerSync/SQLite (`src/core/offline/`).
- Navegación inicial en español (`Inicio`, `Módulos`, `Sincronización`, `Acceso`) con validaciones Zod en el formulario de acceso cerrado.
- Migración SQL inicial de seguridad, roles, permisos granulares, invitaciones cerradas, auditoría y RLS en `supabase/migrations/0001_esquema_base_seguridad.sql`.
- Documentación inicial completa en español (`README.md`, `ARCHITECTURE.md`, `DATABASE.md`, `PERMISSIONS.md`, `OFFLINE.md`, `CHANGELOG.md`).
