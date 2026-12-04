import { createClient, type SupabaseClient } from '@supabase/supabase-js';

import { ConfiguracionEntorno } from '@/core/config/entorno';
import { almacenSeguroSesion } from '@/core/supabase/almacen-seguro';

let instanciaSupabase: SupabaseClient | null = null;

/**
 * Devuelve una instancia única del cliente de Supabase si las variables de
 * entorno públicas (`EXPO_PUBLIC_SUPABASE_URL` y `EXPO_PUBLIC_SUPABASE_ANON_KEY`)
 * están configuradas.
 *
 * Devuelve `null` de forma controlada cuando el proyecto aún no se ha enlazado
 * a una instancia de Supabase, permitiendo arrancar la app y mostrar guías claras.
 */
export function obtenerClienteSupabase(): SupabaseClient | null {
  if (instanciaSupabase) {
    return instanciaSupabase;
  }

  if (
    !ConfiguracionEntorno.supabaseUrl ||
    !ConfiguracionEntorno.supabaseAnonKey
  ) {
    return null;
  }

  instanciaSupabase = createClient(
    ConfiguracionEntorno.supabaseUrl,
    ConfiguracionEntorno.supabaseAnonKey,
    {
      auth: {
        storage: almacenSeguroSesion,
        autoRefreshToken: true,
        persistSession: true,
        // Obligatorio en aplicaciones móviles: las sesiones no llegan por URL del navegador.
        detectSessionInUrl: false,
      },
    }
  );

  return instanciaSupabase;
}
