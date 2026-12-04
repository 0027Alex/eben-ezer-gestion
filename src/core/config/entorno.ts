import { z } from 'zod';

/**
 * Esquema de validación para las variables de entorno públicas de Expo.
 * Nota de seguridad: En aplicaciones móviles solo se deben incluir variables
 * con prefijo `EXPO_PUBLIC_`. Nunca incluyas claves privadas como `service_role`.
 */
const esquemaEntorno = z.object({
  supabaseUrl: z.string().url().optional(),
  supabaseAnonKey: z.string().min(20).optional(),
  powerSyncUrl: z.string().url().optional(),
});

function leerValorOpcional(valor: string | undefined): string | undefined {
  const limpio = valor?.trim();
  return limpio && limpio.length > 0 ? limpio : undefined;
}

// Metro reemplaza únicamente accesos estáticos a `process.env.EXPO_PUBLIC_*`.
const valoresCrudos = {
  supabaseUrl: leerValorOpcional(process.env.EXPO_PUBLIC_SUPABASE_URL),
  supabaseAnonKey: leerValorOpcional(process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY),
  powerSyncUrl: leerValorOpcional(process.env.EXPO_PUBLIC_POWERSYNC_URL),
};

const resultadoValidacion = esquemaEntorno.safeParse(valoresCrudos);

/**
 * Configuración centralizada y validada del entorno de ejecución.
 * Si el archivo `.env` todavía no ha sido configurado, la aplicación no falla
 * al arrancar; en su lugar expone banderas claras para mostrar el estado real.
 */
export const ConfiguracionEntorno = {
  supabaseUrl: resultadoValidacion.success
    ? resultadoValidacion.data.supabaseUrl
    : undefined,
  supabaseAnonKey: resultadoValidacion.success
    ? resultadoValidacion.data.supabaseAnonKey
    : undefined,
  powerSyncUrl: resultadoValidacion.success
    ? resultadoValidacion.data.powerSyncUrl
    : undefined,
  erroresConfiguracion: resultadoValidacion.success
    ? []
    : resultadoValidacion.error.issues.map((issue) => issue.message),
  get supabaseConfigurado(): boolean {
    return Boolean(this.supabaseUrl && this.supabaseAnonKey);
  },
  get powerSyncConfigurado(): boolean {
    return Boolean(this.powerSyncUrl && this.supabaseConfigurado);
  },
} as const;
