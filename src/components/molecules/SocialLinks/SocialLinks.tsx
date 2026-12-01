import { View, type StyleProp, type ViewStyle } from 'react-native';
import { SocialButton, type SocialNetwork } from '@/components/atoms/SocialButton';
import { styles } from './styles';

const networks: SocialNetwork[] = ['twitter', 'facebook', 'instagram'];

export type SocialLinksProps = {
  size?: number;
  gap?: number;
  onPress?: (network: SocialNetwork) => void;
  style?: StyleProp<ViewStyle>;
};

/**
 * Molécula: fila de redes sociales.
 * Reutiliza el átomo SocialButton con cada red disponible.
 */
export function SocialLinks({ size = 34, gap = 36, onPress, style }: SocialLinksProps) {
  return (
    <View style={[styles.container, { gap }, style]}>
      {networks.map((network) => (
        <SocialButton key={network} network={network} size={size} onPress={onPress} />
      ))}
    </View>
  );
}
