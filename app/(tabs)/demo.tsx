import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { spacing, textStyles } from '../../components/theme';
import { companies } from '../../data/companies';
import { getNetworkMode, requestPrice, setNetworkMode, type NetworkMode } from '../../lib/demoNetwork';
import { formatAge, formatPrice } from '../../lib/format';
import { loadPrice, savePrice, type SavedPrice } from '../../lib/priceCache';

const TWENTY_MINUTES = 20 * 60_000;

const NETWORK_MODES: { mode: NetworkMode; label: string }[] = [
  { mode: 'normal', label: 'Normal network' },
  { mode: 'slow4G', label: 'Slow 4G' },
  { mode: 'offline', label: 'Offline' },
];

export default function DemoControls() {
  const [saved, setSaved] = useState<SavedPrice | null>(null);

  const [network, setNetwork] = useState(getNetworkMode);
  const [answer, setAnswer] = useState('No request yet');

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

  function chooseNetwork(mode: NetworkMode) {
    setNetworkMode(mode);
    setNetwork(mode);
  }

  async function testRequest() {
    setAnswer('Waiting for an answer');
    try {
      const { price } = await requestPrice(companies[0]);
      setAnswer(`Answer: ${formatPrice(price)}`);
    } catch {
      setAnswer('Request failed: no connection');
    }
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

      {NETWORK_MODES.map(({ mode, label }) => (
        <Pressable
          key={mode}
          accessibilityRole="radio"
          accessibilityState={{ checked: network === mode }}
          onPress={() => chooseNetwork(mode)}
          style={styles.button}
        >
          <Text style={textStyles.action}>{network === mode ? `${label} (on)` : label}</Text>
        </Pressable>
      ))}

      <Text style={textStyles.body}>{answer}</Text>
      <Pressable accessibilityRole="button" onPress={testRequest} style={styles.button}>
        <Text style={textStyles.action}>Request TCS price</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.md },
  button: { paddingVertical: spacing.md },
});
