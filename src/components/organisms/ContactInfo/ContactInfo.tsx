import { View, type StyleProp, type ViewStyle } from 'react-native';
import { InfoItem } from '@/components/molecules/InfoItem';
import { contactInfo, type InfoEntry } from '@/data/contact';
import { styles } from './styles';

export type ContactInfoProps = {
  items?: InfoEntry[];
  style?: StyleProp<ViewStyle>;
};

/**
 * Organismo: bloque con los datos de contacto.
 * Agrupa la molécula InfoItem con cada dato del negocio.
 */
export function ContactInfo({ items = contactInfo, style }: ContactInfoProps) {
  return (
    <View style={[styles.container, style]}>
      {items.map((item) => (
        <InfoItem
          key={item.id}
          icon={item.icon}
          text={item.text}
          accessibilityLabel={item.label}
        />
      ))}
    </View>
  );
}
