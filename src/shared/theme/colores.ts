/**
 * Paleta institucional oficial de Eben Ezer | Gestión Integral.
 *
 * Basada estrictamente en la identidad visual solicitada:
 * Azul profundo, Blanco, Negro, Gris y Crema (sin degradados).
 */
export const ColoresInstitucionales = {
  // Identidad principal
  azulProfundo: '#0F2A4A',
  azulProfundoOscuro: '#091B30',
  azulInstitucional: '#1B3F6B',
  azulSuave: '#E8EFF7',

  // Neutros y fondos
  blanco: '#FFFFFF',
  negro: '#111418',
  cremaFondo: '#FAF7F2',
  cremaSuperficie: '#F2ECE1',

  // Escala de grises
  grisTextoSecundario: '#525C68',
  grisTextoSuave: '#727C88',
  grisBorde: '#D6DCE3',
  grisSuperficie: '#EEF1F5',

  // Estados semánticos sobrios (institucionales, sin colores estridentes)
  exitoFondo: '#E8F3EC',
  exitoTexto: '#1E5E3A',
  advertenciaFondo: '#FDF3E1',
  advertenciaTexto: '#8A5A10',
  errorFondo: '#FBEAEA',
  errorTexto: '#9B2226',
  infoFondo: '#E8EFF7',
  infoTexto: '#0F2A4A',
} as const;

export type NombreColorInstitucional = keyof typeof ColoresInstitucionales;
