import { Pressable, type StyleProp, type ViewStyle } from 'react-native';
import { AppIcon, type AppIconFamily } from '@/components/atoms/AppIcon';
import { colors } from '@/theme';
import { styles } from './styles';

export type IconButtonProps = {
  icon: string;
  family?: AppIconFamily;
  /** Lado del botón cuadrado */
  size?: number;
  onPress?: () => void;
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

/**
 * Átomo: botón cuadrado con un icono centrado.
 * En el diseño se usa para el botón de regreso del header.
 */
export function IconButton({
  icon,
  family = 'ionicons',
  size = 24,
  onPress,
  accessibilityLabel,
  style,
}: IconButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={8}
      style={({ pressed }) => [
        styles.container,
        { width: size, height: size, borderRadius: 5 },
        pressed && styles.pressed,
        style,
      ]}
    >
      <AppIcon family={family} name={icon} size={Math.round(size * 0.7)} color={colors.white} />
    </Pressable>
  );
}
