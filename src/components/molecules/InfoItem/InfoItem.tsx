import { View } from 'react-native';
import { AppIcon } from '@/components/atoms/AppIcon';
import { AppText } from '@/components/atoms/AppText';
import { colors } from '@/theme';
import { styles } from './styles';

export type InfoItemProps = {
  /** Nombre del icono de MaterialIcons */
  icon: string;
  text: string;
  accessibilityLabel?: string;
};

/**
 * Molécula (Componente 1): fila de dato de contacto.
 * Combina el átomo de icono con el átomo de texto.
 * Se reutiliza tres veces en la pantalla.
 */
export function InfoItem({ icon, text, accessibilityLabel }: InfoItemProps) {
  return (
    <View style={styles.container} accessible accessibilityLabel={accessibilityLabel}>
      <View style={styles.iconWrapper}>
        <AppIcon family="material" name={icon} size={20} color={colors.accent} />
      </View>
      <AppText style={styles.text}>{text}</AppText>
    </View>
  );
}
