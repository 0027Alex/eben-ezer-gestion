import { Eye, EyeOff } from 'lucide-react-native';
import { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  View,
  type TextInputProps,
} from 'react-native';

import { ColoresInstitucionales } from '@/shared/theme/colores';
import { Espaciado, Radios, Tipografia } from '@/shared/theme/espaciado';

interface CampoFormularioProps extends Omit<TextInputProps, 'style'> {
  etiqueta: string;
  error?: string;
  esContrasena?: boolean;
}

/**
 * Campo de entrada estándar con etiqueta visible, mensaje de validación en
 * español y botón opcional para mostrar/ocultar contraseña.
 */
export function CampoFormulario({
  etiqueta,
  error,
  esContrasena = false,
  ...propsEntrada
}: CampoFormularioProps) {
  const [ocultarTexto, setOcultarTexto] = useState(esContrasena);

  return (
    <View style={estilos.contenedor}>
      <Text style={estilos.etiqueta}>{etiqueta}</Text>
      <View
        style={[
          estilos.cajaEntrada,
          error ? estilos.bordeError : estilos.bordeNormal,
        ]}>
        <TextInput
          {...propsEntrada}
          secureTextEntry={ocultarTexto}
          placeholderTextColor={ColoresInstitucionales.grisTextoSuave}
          style={estilos.entrada}
        />
        {esContrasena ? (
          <Pressable
            onPress={() => setOcultarTexto((previo) => !previo)}
            accessibilityRole="button"
            accessibilityLabel={
              ocultarTexto ? 'Mostrar contraseña' : 'Ocultar contraseña'
            }
            style={estilos.botonOjo}>
            {ocultarTexto ? (
              <Eye size={18} color={ColoresInstitucionales.grisTextoSecundario} />
            ) : (
              <EyeOff
                size={18}
                color={ColoresInstitucionales.grisTextoSecundario}
              />
            )}
          </Pressable>
        ) : null}
      </View>
      {error ? <Text style={estilos.textoError}>{error}</Text> : null}
    </View>
  );
}

const estilos = StyleSheet.create({
  contenedor: {
    gap: Espaciado.xs,
  },
  etiqueta: {
    ...Tipografia.cuerpoNegrita,
    color: ColoresInstitucionales.negro,
  },
  cajaEntrada: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: ColoresInstitucionales.blanco,
    borderWidth: 1,
    borderRadius: Radios.md,
    minHeight: 46,
  },
  bordeNormal: {
    borderColor: ColoresInstitucionales.grisBorde,
  },
  bordeError: {
    borderColor: ColoresInstitucionales.errorTexto,
  },
  entrada: {
    flex: 1,
    paddingHorizontal: Espaciado.md,
    paddingVertical: Espaciado.sm,
    ...Tipografia.cuerpo,
    color: ColoresInstitucionales.negro,
  },
  botonOjo: {
    paddingHorizontal: Espaciado.md,
    paddingVertical: Espaciado.sm,
  },
  textoError: {
    ...Tipografia.etiqueta,
    color: ColoresInstitucionales.errorTexto,
  },
});
