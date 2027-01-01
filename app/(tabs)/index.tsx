import { router } from 'expo-router';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

import { PriceChange } from '../../components/PriceChange';
import { colors, textStyles } from '../../components/theme';
import { companies } from '../../data/companies';
import { formatDate, formatPrice } from '../../lib/format';

export default function MyStocks() {
  return (
    <FlatList
      data={companies}
      keyExtractor={(company) => company.symbol}
      contentContainerStyle={styles.list}
      ListHeaderComponent={<Text style={textStyles.caption}>Demo data</Text>}
      renderItem={({ item: company }) => (
        <Pressable
          accessibilityRole="button"
          onPress={() => router.push(`/company/${company.symbol}`)}
          style={({ pressed }) => [styles.row, pressed && styles.pressed]}
        >
          <View style={styles.details}>
            <Text style={[textStyles.body, styles.name]}>{company.name}</Text>
            <Text style={textStyles.caption}>Updated {formatDate(company.priceDate)}</Text>
            {company.isSamplePrice && <Text style={textStyles.caption}>Sample price</Text>}
            {company.resultsOut && <Text style={styles.resultsTag}>Results out</Text>}
          </View>
          <View style={styles.price}>
            <Text style={textStyles.number}>{formatPrice(company.price)}</Text>
            <PriceChange changePercent={company.changePercent} />
          </View>
        </Pressable>
      )}
    />
  );
}

const styles = StyleSheet.create({
  list: { padding: 16 },
  row: {
    flexDirection: 'row',
    // With large text, the price moves below the name instead of being cut off.
    flexWrap: 'wrap',
    gap: 12,
    paddingVertical: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: colors.line,
  },
  pressed: { opacity: 0.6 },
  details: { flexGrow: 1, flexShrink: 1, flexBasis: 160, gap: 4 },
  name: { fontWeight: '600' },
  price: { alignItems: 'flex-end', gap: 4 },
  resultsTag: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
    backgroundColor: colors.line,
    color: colors.text,
    fontSize: 13,
    fontWeight: '600',
  },
});
