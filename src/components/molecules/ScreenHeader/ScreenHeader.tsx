import { View } from 'react-native';
import { AppText } from '@/components/atoms/AppText';
import { IconButton } from '@/components/atoms/IconButton';
import { styles } from './styles';

export type ScreenHeaderProps = {
  title: string;
  onBack?: () => void;
};

/**
 * Molécula: barra superior con el botón de regreso y el título centrado.
 * Se compone del átomo IconButton y del átomo AppText.
 */
export function ScreenHeader({ title, onBack }: ScreenHeaderProps) {
  return (
    <View style={styles.container}>
      <IconButton
        icon="chevron-back"
        size={24}
        onPress={onBack}
        accessibilityLabel="Regresar"
        style={styles.backButton}
      />
      <AppText variant="title">{title}</AppText>
    </View>
  );
}
