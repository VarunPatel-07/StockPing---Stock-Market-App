import { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, Polyline } from 'react-native-svg';

import { formatPrice } from '../lib/format';
import { colors, spacing, textStyles } from './theme';

const HEIGHT = 160;
// Space at the edges so the line and the last dot are not cut off.
const EDGE = 8;

export function PriceChart({ prices }: { prices: number[] }) {
  const [width, setWidth] = useState(0);

  const high = Math.max(...prices);
  const low = Math.min(...prices);
  // If every price is the same, divide by 1 instead of 0.
  const range = high - low || 1;

  const points = prices.map((price, index) => ({
    x: EDGE + (index / (prices.length - 1)) * (width - EDGE * 2),
    y: EDGE + ((high - price) / range) * (HEIGHT - EDGE * 2),
  }));
  const latest = points[points.length - 1];

  return (
    <View style={styles.chart}>
      <Text style={textStyles.caption}>High {formatPrice(high)}</Text>
      <View
        style={styles.plot}
        onLayout={(event) => setWidth(event.nativeEvent.layout.width)}
        accessible
        accessibilityRole="image"
        accessibilityLabel={`Price line from ${formatPrice(prices[0])} to ${formatPrice(prices[prices.length - 1])} over ${prices.length} trading days`}
      >
        {width > 0 && (
          <Svg width={width} height={HEIGHT}>
            <Polyline
              points={points.map(({ x, y }) => `${x},${y}`).join(' ')}
              fill="none"
              stroke={colors.text}
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <Circle cx={latest.x} cy={latest.y} r={4} fill={colors.text} />
          </Svg>
        )}
      </View>
      <Text style={textStyles.caption}>Low {formatPrice(low)}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  chart: { gap: spacing.sm },
  plot: { height: HEIGHT },
});
