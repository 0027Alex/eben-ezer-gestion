import * as Network from 'expo-network';
import { useCallback, useEffect, useState } from 'react';

export interface EstadoRed {
  cargando: boolean;
  conectado: boolean;
  internetAlcanzable: boolean;
  tipoConexion: Network.NetworkStateType | null;
  recargar: () => Promise<void>;
}

/**
 * Hook reutilizable para monitorear el estado de conectividad del dispositivo
 * usando `expo-network`. Sirve para mostrar al usuario cuándo opera en modo
 * offline y cuándo puede sincronizar cambios con Supabase/PowerSync.
 */
export function useEstadoRed(): EstadoRed {
  const [cargando, setCargando] = useState(true);
  const [conectado, setConectado] = useState(false);
  const [internetAlcanzable, setInternetAlcanzable] = useState(false);
  const [tipoConexion, setTipoConexion] =
    useState<Network.NetworkStateType | null>(null);

  const aplicarEstado = useCallback((estado: Network.NetworkState) => {
    setConectado(Boolean(estado.isConnected));
    setInternetAlcanzable(
      Boolean(estado.isInternetReachable ?? estado.isConnected)
    );
    setTipoConexion(estado.type ?? null);
    setCargando(false);
  }, []);

  const recargar = useCallback(async () => {
    try {
      const estado = await Network.getNetworkStateAsync();
      aplicarEstado(estado);
    } catch {
      setConectado(false);
      setInternetAlcanzable(false);
      setTipoConexion(null);
      setCargando(false);
    }
  }, [aplicarEstado]);

  useEffect(() => {
    let montado = true;

    Network.getNetworkStateAsync()
      .then((estado) => {
        if (montado) {
          aplicarEstado(estado);
        }
      })
      .catch(() => {
        if (montado) {
          setConectado(false);
          setInternetAlcanzable(false);
          setTipoConexion(null);
          setCargando(false);
        }
      });

    const suscripcion = Network.addNetworkStateListener((estado) => {
      if (montado) {
        aplicarEstado(estado);
      }
    });

    return () => {
      montado = false;
      suscripcion.remove();
    };
  }, [aplicarEstado]);

  return {
    cargando,
    conectado,
    internetAlcanzable,
    tipoConexion,
    recargar,
  };
}
