import { Text, type TextProps } from 'react-native';
import { styles } from './styles';

export type AppTextVariant = 'title' | 'body' | 'caption';

export type AppTextProps = TextProps & {
  /** Tamaño y peso definidos en el sistema de diseño */
  variant?: AppTextVariant;
};

/**
 * Átomo de texto.
 * Todos los textos de la app pasan por aquí para respetar la tipografía
 * y los colores del diseño.
 */
export function AppText({ variant = 'body', style, ...rest }: AppTextProps) {
  return <Text style={[styles.base, styles[variant], style]} {...rest} />;
}
