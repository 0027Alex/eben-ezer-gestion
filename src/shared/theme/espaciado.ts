/**
 * Tokens de espaciado, bordes y tipografía para mantener
 * coherencia visual entre todos los módulos de la aplicación.
 */
export const Espaciado = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const Radios = {
  sm: 6,
  md: 10,
  lg: 14,
  completo: 999,
} as const;

export const Tipografia = {
  tituloPantalla: {
    fontSize: 22,
    lineHeight: 28,
    fontWeight: '700' as const,
  },
  subtituloSeccion: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '600' as const,
  },
  cuerpo: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '400' as const,
  },
  cuerpoNegrita: {
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '600' as const,
  },
  etiqueta: {
    fontSize: 12,
    lineHeight: 16,
    fontWeight: '500' as const,
  },
} as const;

/** Ancho máximo del contenido en pantallas grandes (tablets / web) */
export const ANCHO_MAXIMO_CONTENIDO = 920;
