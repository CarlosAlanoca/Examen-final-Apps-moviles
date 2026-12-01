import { LinearGradient } from 'expo-linear-gradient';
import { Pressable, View } from 'react-native';
import { AppIcon } from '@/components/atoms/AppIcon';
import { colors, instagramGradient } from '@/theme';
import { styles } from './styles';

export type SocialNetwork = 'twitter' | 'facebook' | 'instagram';

type SocialAppearance = {
  label: string;
  icon: string;
  backgroundColor: string;
  gradient: readonly [string, string, ...string[]] | null;
  /** Radio relativo al tamaño: círculo (0.5) o cuadrado redondeado (0.3) */
  radiusRatio: number;
};

const appearances: Record<SocialNetwork, SocialAppearance> = {
  twitter: {
    label: 'Twitter',
    icon: 'twitter',
    backgroundColor: colors.twitter,
    gradient: null,
    radiusRatio: 0.5,
  },
  facebook: {
    label: 'Facebook',
    icon: 'facebook',
    backgroundColor: colors.facebook,
    gradient: null,
    radiusRatio: 0.5,
  },
  instagram: {
    label: 'Instagram',
    icon: 'instagram',
    backgroundColor: colors.white,
    gradient: instagramGradient,
    radiusRatio: 0.3,
  },
};

export type SocialButtonProps = {
  /** Red social que define color, forma e icono */
  network: SocialNetwork;
  size?: number;
  onPress?: (network: SocialNetwork) => void;
};

/**
 * Átomo (Componente 2): botón circular de red social.
 * Twitter y Facebook usan color sólido; Instagram usa el degradado oficial.
 */
export function SocialButton({ network, size = 34, onPress }: SocialButtonProps) {
  const appearance = appearances[network];
  const shape = {
    width: size,
    height: size,
    borderRadius: size * appearance.radiusRatio,
  };
  const iconSize = Math.round(size * 0.56);
  const gradient = appearance.gradient;

  return (
    <Pressable
      onPress={() => onPress?.(network)}
      accessibilityRole="button"
      accessibilityLabel={appearance.label}
      hitSlop={6}
      style={({ pressed }) => [pressed && styles.pressed]}
    >
      {gradient ? (
        <LinearGradient
          colors={gradient}
          start={{ x: 0, y: 1 }}
          end={{ x: 1, y: 0 }}
          style={[styles.base, shape]}
        >
          <AppIcon family="fontawesome" name={appearance.icon} size={iconSize} color={colors.white} />
        </LinearGradient>
      ) : (
        <View style={[styles.base, shape, { backgroundColor: appearance.backgroundColor }]}>
          <AppIcon family="fontawesome" name={appearance.icon} size={iconSize} color={colors.white} />
        </View>
      )}
    </Pressable>
  );
}
