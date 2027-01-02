import { StyleSheet } from 'react-native';

export const colors = {
  background: '#FFFFFF',
  text: '#111111',
  mutedText: '#5F6368',
  line: '#E6E8EA',
  green: '#0A7A4B',
  red: '#C62828',
};

// 8-point grid. xs is a half step, only for text that belongs together.
export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
};

export const textStyles = StyleSheet.create({
  title: { fontSize: 20, fontWeight: '600', color: colors.text },
  heading: { fontSize: 16, fontWeight: '600', color: colors.text },
  body: { fontSize: 16, color: colors.text },
  caption: { fontSize: 13, color: colors.mutedText },
  action: { fontSize: 16, fontWeight: '600', color: colors.green },
  // tabular-nums gives every digit the same width, so prices line up and do not jump.
  number: { fontSize: 16, fontWeight: '600', color: colors.text, fontVariant: ['tabular-nums'] },
  largeNumber: { fontSize: 40, fontWeight: '700', color: colors.text, fontVariant: ['tabular-nums'] },
});
