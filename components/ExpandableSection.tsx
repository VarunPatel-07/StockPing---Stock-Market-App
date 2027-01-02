import { useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors, spacing, textStyles } from './theme';

export function ExpandableSection({ title, children }: { title: string; children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View style={styles.section}>
      <Pressable
        accessibilityRole="button"
        accessibilityLabel={title}
        accessibilityState={{ expanded: isOpen }}
        onPress={() => setIsOpen(!isOpen)}
        style={({ pressed }) => [styles.header, pressed && styles.pressed]}
      >
        <Text style={[textStyles.heading, styles.title]}>{title}</Text>
        <Text style={textStyles.action}>{isOpen ? 'Hide' : 'Show'}</Text>
      </Pressable>
      {isOpen && <View style={styles.content}>{children}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  section: { borderTopWidth: StyleSheet.hairlineWidth, borderTopColor: colors.line },
  header: { flexDirection: 'row', gap: spacing.md, paddingVertical: spacing.md },
  pressed: { opacity: 0.6 },
  title: { flex: 1 },
  content: { gap: spacing.sm, paddingBottom: spacing.md },
});
