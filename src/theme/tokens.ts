/**
 * Tokens de diseño extraídos del archivo de Figma.
 * Centralizar aquí colores, tipografía y espaciados permite
 * que todos los componentes compartan la misma base visual.
 */

export const colors = {
  /** Morado del botón de regreso */
  primary: '#AD6CF5',
  /** Naranja de los iconos de contacto */
  accent: '#F56606',
  /** Texto principal */
  text: '#1A1A1A',
  white: '#FFFFFF',
  /** Fondo de pantalla */
  background: '#FFFFFF',
  /** Línea divisoria del header */
  border: '#F1F1F1',
  /** Redes sociales */
  twitter: '#00A6DE',
  facebook: '#334C8C',
} as const;

/** Degradado oficial de Instagram (de abajo-izquierda a arriba-derecha) */
export const instagramGradient = [
  '#FEDA75',
  '#FA7E1E',
  '#D62976',
  '#962FBF',
  '#4F5BD5',
] as const;

export const spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
} as const;

export const radius = {
  sm: 4,
  md: 8,
  lg: 12,
  full: 999,
} as const;

export const fonts = {
  regular: 'Montserrat_400Regular',
  semibold: 'Montserrat_600SemiBold',
  bold: 'Montserrat_700Bold',
} as const;
