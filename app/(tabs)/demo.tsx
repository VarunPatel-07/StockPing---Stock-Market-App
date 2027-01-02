import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { spacing, textStyles } from '../../components/theme';
import { formatAge, formatPrice } from '../../lib/format';
import { loadPrice, savePrice, type SavedPrice } from '../../lib/priceCache';

const TWENTY_MINUTES = 20 * 60_000;

export default function DemoControls() {
  const [saved, setSaved] = useState<SavedPrice | null>(null);

  useEffect(() => {
    loadPrice('TCS').then(setSaved);
  }, []);

  async function saveOldPrice() {
    const oldPrice = {
      price: 2510,
      changePercent: -0.35,
      isSamplePrice: true,
      updatedAt: Date.now() - TWENTY_MINUTES,
    };
    await savePrice('TCS', oldPrice);
    setSaved(oldPrice);
  }

  return (
    <View style={styles.screen}>
      <Text style={textStyles.body}>
        {saved
          ? `Saved TCS price: ${formatPrice(saved.price)}, ${formatAge(saved.updatedAt, Date.now())}`
          : 'No saved TCS price'}
      </Text>
      <Pressable accessibilityRole="button" onPress={saveOldPrice} style={styles.button}>
        <Text style={textStyles.action}>Save a 20 min old TCS price</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.md },
  button: { paddingVertical: spacing.md },
});
