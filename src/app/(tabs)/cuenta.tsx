import { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { z } from 'zod';

import { ConfiguracionEntorno } from '@/core/config/entorno';
import { obtenerClienteSupabase } from '@/core/supabase/cliente';
import { BotonInstitucional } from '@/shared/components/BotonInstitucional';
import { CampoFormulario } from '@/shared/components/CampoFormulario';
import { ContenedorPantalla } from '@/shared/components/ContenedorPantalla';
import { EncabezadoPantalla } from '@/shared/components/EncabezadoPantalla';
import { InsigniaEstado } from '@/shared/components/InsigniaEstado';
import { TarjetaInstitucional } from '@/shared/components/TarjetaInstitucional';
import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Tipografia } from '@/shared/theme/espaciado';

const esquemaAcceso = z.object({
  correo: z
    .string()
    .trim()
    .email('Ingresa un correo electrónico válido.'),
  contrasena: z
    .string()
    .min(8, 'La contraseña debe tener al menos 8 caracteres.'),
});

/**
 * Pantalla de autenticación institucional.
 *
 * Política de seguridad:
 * No existe registro público abierto. Las cuentas se habilitan únicamente
 * mediante invitación emitida por usuarios autorizados en el servidor.
 */
export default function PantallaAcceso() {
  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [erroresCampo, setErroresCampo] = useState<{
    correo?: string;
    contrasena?: string;
  }>({});
  const [mensajeError, setMensajeError] = useState<string | null>(null);
  const [mensajeExito, setMensajeExito] = useState<string | null>(null);
  const [cargando, setCargando] = useState(false);
  const [correoSesion, setCorreoSesion] = useState<string | null>(null);

  useEffect(() => {
    const supabase = obtenerClienteSupabase();
    if (!supabase) {
      return;
    }

    void supabase.auth.getSession().then(({ data }) => {
      setCorreoSesion(data.session?.user.email ?? null);
    });

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_evento, sesion) => {
        setCorreoSesion(sesion?.user.email ?? null);
      }
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  async function manejarInicioSesion() {
    setMensajeError(null);
    setMensajeExito(null);

    const validacion = esquemaAcceso.safeParse({ correo, contrasena });
    if (!validacion.success) {
      const errores: { correo?: string; contrasena?: string } = {};
      for (const issue of validacion.error.issues) {
        if (issue.path[0] === 'correo') {
          errores.correo = issue.message;
        }
        if (issue.path[0] === 'contrasena') {
          errores.contrasena = issue.message;
        }
      }
      setErroresCampo(errores);
      return;
    }

    setErroresCampo({});

    const supabase = obtenerClienteSupabase();
    if (!supabase) {
      setMensajeError(
        'Aún no se han configurado las variables EXPO_PUBLIC_SUPABASE_URL y EXPO_PUBLIC_SUPABASE_ANON_KEY en el archivo .env.'
      );
      return;
    }

    setCargando(true);
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: validacion.data.correo,
        password: validacion.data.contrasena,
      });

      if (error) {
        setMensajeError(
          'No se pudo iniciar sesión. Verifica tu correo, contraseña o estado de activación.'
        );
        return;
      }

      setCorreoSesion(data.user?.email ?? validacion.data.correo);
      setContrasena('');
      setMensajeExito('Sesión iniciada correctamente.');
    } catch {
      setMensajeError(
        'Ocurrió un error inesperado de red al conectar con Supabase Auth.'
      );
    } finally {
      setCargando(false);
    }
  }

  async function manejarCerrarSesion() {
    const supabase = obtenerClienteSupabase();
    if (!supabase) {
      return;
    }

    setCargando(true);
    setMensajeError(null);
    setMensajeExito(null);

    try {
      await supabase.auth.signOut();
      setCorreoSesion(null);
      setMensajeExito('Sesión cerrada de forma segura.');
    } finally {
      setCargando(false);
    }
  }

  return (
    <ContenedorPantalla>
      <EncabezadoPantalla
        etiquetaSuperior="Seguridad institucional"
        titulo="Acceso autorizado"
        subtitulo="El ingreso al sistema es exclusivo para personal y miembros activados por invitación."
      />

      {!ConfiguracionEntorno.supabaseConfigurado ? (
        <TarjetaInstitucional
          variante="crema"
          titulo="Configuración de Supabase pendiente">
          <InsigniaEstado
            etiqueta="Modo preparación (.env no configurado)"
            tipo="advertencia"
          />
          <Text style={estilos.textoInfo}>
            Para habilitar el inicio de sesión real en Etapa 1, crea tu archivo
            `.env` tomando como plantilla `.env.example` y agrega la URL y clave
            anónima pública de tu proyecto Supabase.
          </Text>
        </TarjetaInstitucional>
      ) : null}

      {correoSesion ? (
        <TarjetaInstitucional
          titulo="Sesión activa"
          subtitulo="Tu token de sesión está protegido mediante almacenamiento seguro del dispositivo.">
          <InsigniaEstado etiqueta="Autenticado" tipo="exito" />
          <Text style={estilos.correoActivo}>{correoSesion}</Text>
          {mensajeExito ? (
            <Text style={estilos.textoExito}>{mensajeExito}</Text>
          ) : null}
          <BotonInstitucional
            titulo="Cerrar sesión"
            onPress={manejarCerrarSesion}
            cargando={cargando}
            variante="secundario"
          />
        </TarjetaInstitucional>
      ) : (
        <TarjetaInstitucional
          titulo="Iniciar sesión"
          subtitulo="Usa las credenciales asociadas a tu invitación institucional.">
          <View style={estilos.formulario}>
            <CampoFormulario
              etiqueta="Correo electrónico"
              placeholder="nombre@ejemplo.org"
              keyboardType="email-address"
              autoCapitalize="none"
              autoCorrect={false}
              value={correo}
              onChangeText={setCorreo}
              error={erroresCampo.correo}
            />

            <CampoFormulario
              etiqueta="Contraseña"
              placeholder="Mínimo 8 caracteres"
              esContrasena
              autoCapitalize="none"
              value={contrasena}
              onChangeText={setContrasena}
              error={erroresCampo.contrasena}
            />

            {mensajeError ? (
              <View style={estilos.alertaError}>
                <Text style={estilos.textoError}>{mensajeError}</Text>
              </View>
            ) : null}

            {mensajeExito ? (
              <Text style={estilos.textoExito}>{mensajeExito}</Text>
            ) : null}

            <BotonInstitucional
              titulo="Ingresar al sistema"
              onPress={manejarInicioSesion}
              cargando={cargando}
            />
          </View>
        </TarjetaInstitucional>
      )}
    </ContenedorPantalla>
  );
}

const estilos = StyleSheet.create({
  formulario: {
    gap: Espaciado.md,
  },
  textoInfo: {
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.grisTextoSecundario,
  },
  correoActivo: {
    ...Tipografia.cuerpoNegrita,
    color: ColoresInstitucionales.azulProfundo,
  },
  alertaError: {
    backgroundColor: ColoresInstitucionales.errorFondo,
    padding: Espaciado.sm,
    borderRadius: 8,
  },
  textoError: {
    ...Tipografia.etiqueta,
    color: ColoresInstitucionales.errorTexto,
  },
  textoExito: {
    ...Tipografia.etiqueta,
    color: ColoresInstitucionales.exitoTexto,
  },
});
