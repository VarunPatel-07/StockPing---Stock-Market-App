import { StyleSheet, Text, View } from 'react-native';

import { spacing, textStyles } from './theme';

export function SectionHeading({ title, note }: { title: string; note?: string }) {
  return (
    <View style={styles.row}>
      <Text style={textStyles.heading} accessibilityRole="header">
        {title}
      </Text>
      {note && <Text style={textStyles.caption}>{note}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    columnGap: spacing.sm,
  },
});
