import type { PowerSyncDatabase } from '@powersync/react-native';
import { NativeModules, Platform } from 'react-native';

import { ConfiguracionEntorno } from '@/core/config/entorno';
import { EsquemaLocalPowerSync } from '@/core/offline/esquema';

export type EstadoMotorOffline =
  | 'no_inicializado'
  | 'listo_local'
  | 'requiere_development_build'
  | 'no_soportado_web'
  | 'error';

export interface DiagnosticoOffline {
  estado: EstadoMotorOffline;
  mensaje: string;
  powerSyncUrlConfigurada: boolean;
}

let instanciaPowerSync: PowerSyncDatabase | null = null;
let ultimoDiagnostico: DiagnosticoOffline = {
  estado: 'no_inicializado',
  mensaje:
    'El motor SQLite local aún no se ha inicializado. Se activará en Development Build.',
  powerSyncUrlConfigurada: ConfiguracionEntorno.powerSyncConfigurado,
};

/**
 * Inicializa de forma segura la base de datos local SQLite con PowerSync.
 *
 * Nota pedagógica:
 * `@op-engineering/op-sqlite` evalúa `NativeModules.OPSQLite` al importarse.
 * Si se importara estáticamente en Expo Go (donde ese módulo nativo no existe),
 * la app fallaría al arrancar. Por eso verificamos primero si el módulo nativo
 * está disponible y solo entonces cargamos `@powersync/react-native`.
 */
export function inicializarBaseDatosLocal(): DiagnosticoOffline {
  if (Platform.OS === 'web') {
    ultimoDiagnostico = {
      estado: 'no_soportado_web',
      mensaje:
        'La vista Web no ejecuta OP-SQLite nativo. Usa Android/iOS Development Build para pruebas offline reales.',
      powerSyncUrlConfigurada: ConfiguracionEntorno.powerSyncConfigurado,
    };
    return ultimoDiagnostico;
  }

  if (instanciaPowerSync) {
    return ultimoDiagnostico;
  }

  // En Expo Go `NativeModules.OPSQLite` es undefined; evitamos importar
  // `@powersync/react-native` para que la aplicación abra sin errores.
  if (!NativeModules.OPSQLite) {
    ultimoDiagnostico = {
      estado: 'requiere_development_build',
      mensaje:
        'Ejecutando en Expo Go: el módulo nativo OP-SQLite no está incluido aquí. La interfaz funciona normalmente, pero la base offline real requerirá un Development Build.',
      powerSyncUrlConfigurada: ConfiguracionEntorno.powerSyncConfigurado,
    };
    return ultimoDiagnostico;
  }

  try {
    // Carga diferida intencional para no evaluar código nativo ausente en Expo Go.
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const { PowerSyncDatabase: PowerSyncDatabaseConstructor } = require('@powersync/react-native') as typeof import('@powersync/react-native');

    instanciaPowerSync = new PowerSyncDatabaseConstructor({
      schema: EsquemaLocalPowerSync,
      database: {
        dbFilename: 'ebenezer_gestion.db',
      },
    });

    ultimoDiagnostico = {
      estado: 'listo_local',
      mensaje: ConfiguracionEntorno.powerSyncConfigurado
        ? 'SQLite local inicializado y listo para conectar con PowerSync.'
        : 'SQLite local inicializado. Falta configurar EXPO_PUBLIC_POWERSYNC_URL para sincronizar con la nube.',
      powerSyncUrlConfigurada: ConfiguracionEntorno.powerSyncConfigurado,
    };
  } catch (error) {
    const detalle =
      error instanceof Error ? error.message : 'Error desconocido de SQLite.';
    const esErrorModuloNativo =
      detalle.toLowerCase().includes('op-sqlite') ||
      detalle.toLowerCase().includes('native') ||
      detalle.toLowerCase().includes('turbo');

    ultimoDiagnostico = {
      estado: esErrorModuloNativo ? 'requiere_development_build' : 'error',
      mensaje: esErrorModuloNativo
        ? 'Este entorno (ej. Expo Go) no incluye el módulo nativo OP-SQLite. Compila un Expo Development Build para usar la base offline.'
        : `No se pudo inicializar SQLite local: ${detalle}`,
      powerSyncUrlConfigurada: ConfiguracionEntorno.powerSyncConfigurado,
    };
  }

  return ultimoDiagnostico;
}

export function obtenerBaseDatosLocal(): PowerSyncDatabase | null {
  return instanciaPowerSync;
}

export function obtenerDiagnosticoOffline(): DiagnosticoOffline {
  return ultimoDiagnostico;
}
