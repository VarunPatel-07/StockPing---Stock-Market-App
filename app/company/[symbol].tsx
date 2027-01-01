import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { PriceChange } from '../../components/PriceChange';
import { textStyles } from '../../components/theme';
import { companies } from '../../data/companies';
import { formatPrice } from '../../lib/format';

export default function Company() {
  const { symbol } = useLocalSearchParams<{ symbol: string }>();
  const company = companies.find((item) => item.symbol === symbol);

  if (!company) {
    return (
      <View style={styles.screen}>
        <Text style={textStyles.body}>Company not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.screen}>
      <Text style={textStyles.caption}>Demo data</Text>
      <Text style={textStyles.title}>{company.name}</Text>
      <Text style={textStyles.largeNumber}>{formatPrice(company.price)}</Text>
      <PriceChange changePercent={company.changePercent} />
      {company.isSamplePrice && <Text style={textStyles.caption}>Sample price</Text>}
      {company.resultsOut && (
        <Link href={`/results/${company.symbol}`} style={textStyles.action}>
          See results
        </Link>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 8 },
});
