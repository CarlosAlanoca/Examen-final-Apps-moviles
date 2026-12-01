import { Image, ScrollView, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ContactInfo, ScreenHeader, SocialLinks } from '@/components';
import { colors } from '@/theme';

const illustration = require('../../assets/illustration.png');

/**
 * Vista (page) "Contact Us".
 * Compone el organismo ContactInfo y la molécula SocialLinks
 * dentro de la estructura de la pantalla.
 */
export default function ContactUsPage() {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScreenHeader title="Contact Us" />
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.illustrationWrapper}>
          <Image source={illustration} style={styles.illustration} resizeMode="contain" />
        </View>
        <ContactInfo style={styles.infoSection} />
        <SocialLinks style={styles.socialSection} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 24,
    paddingBottom: 40,
  },
  illustrationWrapper: {
    alignItems: 'center',
    paddingHorizontal: 16,
    marginTop: 44,
  },
  illustration: {
    width: '100%',
    aspectRatio: 396 / 299,
  },
  infoSection: {
    marginTop: 52,
  },
  socialSection: {
    marginTop: 26,
  },
});
