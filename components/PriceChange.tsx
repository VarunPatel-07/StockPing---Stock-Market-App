import { Text } from 'react-native';

import { formatChange } from '../lib/format';
import { colors, textStyles } from './theme';

export function PriceChange({ changePercent }: { changePercent: number }) {
  if (changePercent === 0) {
    return (
      <Text style={textStyles.number} accessibilityLabel="No change">
        {formatChange(changePercent)}
      </Text>
    );
  }

  const isUp = changePercent > 0;

  return (
    <Text
      style={[textStyles.number, { color: isUp ? colors.green : colors.red }]}
      // Screen readers often skip the minus sign, so say the direction in words.
      accessibilityLabel={`${isUp ? 'Up' : 'Down'} ${Math.abs(changePercent)}%`}
    >
      {formatChange(changePercent)}
    </Text>
  );
}
