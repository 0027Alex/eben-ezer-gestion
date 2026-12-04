# Eben Ezer | Gestión Integral

Sistema integral móvil para la administración institucional, ministerial, operativa y financiera de la **Iglesia Eben Ezer AD** (San Marcos, El Salvador).

> **Estado actual del proyecto:** `v0.1.0` — **Etapa 0 completada (Fundación técnica y documentación base)**. Los módulos funcionales (A–K) están planificados por etapas y se irán construyendo progresivamente.

---

## 1. Stack tecnológico verificado

| Capa | Tecnología | Versión en `package.json` | Propósito |
| :--- | :--- | :--- | :--- |
| Framework móvil | Expo SDK + React Native | `expo ^58.1.1` / `react-native 0.88.1` | Compilación multiplataforma Android e iOS |
| Enrutamiento | Expo Router | `~58.0.34` | Navegación basada en archivos (`src/app/`) |
| Lenguaje | TypeScript | `~6.0.3` (`strict: true`) | Seguridad de tipos y mantenimiento a largo plazo |
| Validación | Zod | `^4.6.7` | Validación de formularios y variables de entorno |
| Backend y Auth | Supabase | `@supabase/supabase-js ^2.120.0` | PostgreSQL, Auth cerrado, Storage privado y RLS |
| Almacenamiento seguro | Expo SecureStore | `~58.0.3` | Resguardo cifrado de tokens de sesión en el teléfono |
| Motor Offline | PowerSync + OP-SQLite | `@powersync/react-native ^2.4.1` + `@op-engineering/op-sqlite ^18.2.5` | Persistencia SQLite local y sincronización bidireccional |
| Conectividad | Expo Network | `~58.0.6` | Detección en vivo de estado en línea / sin conexión |

---

## 2. Requisitos previos en tu computadora

1. **Node.js 22.13+** (probado en `v22.23.5`).
2. **Git** para control de versiones.
3. **Android Studio** (opcional si deseas compilar y probar en emulador Android local) o cuenta gratuita en **Expo / EAS** para compilar en la nube (**EAS Build**) tanto Android como iOS desde Windows.
4. **Nota importante sobre Expo Go:** Este proyecto usa `@op-engineering/op-sqlite` (código nativo en C++ para PowerSync). **Expo Go no soporta módulos nativos C++ externos**, por lo que las pruebas reales de SQLite/PowerSync deben ejecutarse mediante **Expo Development Build** (`npx expo run:android` o `npx eas-cli build --profile development`).

---

## 3. Instalación y puesta en marcha

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   npm install
   ```
2. **Configurar variables de entorno:**
   Copia `.env.example` como `.env` en la raíz del proyecto y completa las claves públicas cuando crees tu proyecto en Supabase y tu instancia de PowerSync:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
   EXPO_PUBLIC_SUPABASE_ANON_KEY=tu-clave-anon-publica
   EXPO_PUBLIC_POWERSYNC_URL=https://tu-instancia.powersync.journeyapps.com
   ```
   *(Nunca subas `.env` a GitHub ni coloques claves privadas `service_role` en la app móvil).*
3. **Verificar salud del proyecto:**
   ```bash
   npx tsc --noEmit
   npx expo lint
   npx expo-doctor
   ```
4. **Iniciar servidor de desarrollo:**
   ```bash
   npx expo start
   ```

---

## 4. Estructura de carpetas

```text
EBEN-EZER-GESTION/
├── src/
│   ├── app/                  # Pantallas y navegación (Expo Router)
│   ├── core/                 # Infraestructura: entorno, Supabase, PowerSync y seguridad
│   ├── features/             # Catálogo y futuros módulos funcionales (A-K)
│   └── shared/               # Tema visual, componentes UI y hooks reutilizables
├── supabase/
│   └── migrations/           # Migraciones SQL versionadas y políticas RLS
├── assets/                   # Íconos y pantalla de bienvenida
├── ARCHITECTURE.md           # Arquitectura del sistema y decisiones técnicas
├── DATABASE.md               # Estructura de base de datos PostgreSQL y seguridad
├── PERMISSIONS.md            # Roles, permisos granulares y sistema de invitaciones
├── OFFLINE.md                # Estrategia offline y sincronización PowerSync/SQLite
└── CHANGELOG.md              # Historial de versiones y etapas
```

---

## 5. Documentación obligatoria del proyecto

- [ARCHITECTURE.md](./ARCHITECTURE.md): diseño por capas y decisiones técnicas.
- [DATABASE.md](./DATABASE.md): modelo relacional, migraciones y protección de datos.
- [PERMISSIONS.md](./PERMISSIONS.md): roles, permisos granulares y políticas RLS.
- [OFFLINE.md](./OFFLINE.md): funcionamiento sin conexión y manejo de conflictos.
- [CHANGELOG.md](./CHANGELOG.md): registro cronológico de cambios.
