import { StyleSheet } from 'react-native';
import { colors, fonts } from '@/theme';

export const styles = StyleSheet.create({
  base: {
    color: colors.text,
    fontFamily: fonts.regular,
    /** Evita el padding interno extra de Android y mantiene la altura del diseño */
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  title: {
    fontFamily: fonts.bold,
    fontSize: 19,
    letterSpacing: 0.1,
  },
  body: {
    fontFamily: fonts.regular,
    fontSize: 17,
    lineHeight: 24,
  },
  caption: {
    fontFamily: fonts.semibold,
    fontSize: 14,
    lineHeight: 20,
  },
});
