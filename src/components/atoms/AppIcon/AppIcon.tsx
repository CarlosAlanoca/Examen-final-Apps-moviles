import { FontAwesome, Ionicons, MaterialIcons } from '@expo/vector-icons';
import type { ComponentType } from 'react';
import { colors } from '@/theme';

export type AppIconFamily = 'material' | 'fontawesome' | 'ionicons';

export type AppIconProps = {
  /** Nombre del icono dentro de la familia */
  name: string;
  family?: AppIconFamily;
  size?: number;
  color?: string;
};

type IconComponent = ComponentType<{
  name: string;
  size?: number;
  color?: string;
}>;

const families: Record<AppIconFamily, IconComponent> = {
  material: MaterialIcons as unknown as IconComponent,
  fontawesome: FontAwesome as unknown as IconComponent,
  ionicons: Ionicons as unknown as IconComponent,
};

/**
 * Átomo de icono.
 * Unifica el uso de las distintas familias de iconos en un solo componente.
 */
export function AppIcon({
  name,
  family = 'material',
  size = 20,
  color = colors.text,
}: AppIconProps) {
  const Icon = families[family];
  return <Icon name={name} size={size} color={color} />;
}
