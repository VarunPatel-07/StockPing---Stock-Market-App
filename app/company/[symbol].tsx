import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { PriceChange } from '../../components/PriceChange';
import { textStyles } from '../../components/theme';
import { companies } from '../../data/companies';
import { formatDate, formatPrice } from '../../lib/format';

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
    <ScrollView contentContainerStyle={styles.screen}>
      <View style={styles.section}>
        <Text style={textStyles.caption}>Demo data</Text>
        <Text style={textStyles.title} accessibilityRole="header">
          {company.name}
        </Text>
        <Text style={textStyles.largeNumber}>{formatPrice(company.price)}</Text>
        <PriceChange changePercent={company.changePercent} />
        <Text style={textStyles.caption}>Updated {formatDate(company.priceDate)}</Text>
        {company.isSamplePrice && <Text style={textStyles.caption}>Sample price</Text>}
      </View>

      <View style={styles.section}>
        <Text style={textStyles.heading} accessibilityRole="header">
          What changed
        </Text>
        <Text style={textStyles.body}>{company.whatChanged}</Text>
        {company.resultsOut && (
          <Link href={`/results/${company.symbol}`} style={textStyles.action}>
            See results
          </Link>
        )}
      </View>

      <View style={styles.section}>
        <Text style={textStyles.heading} accessibilityRole="header">
          Key numbers
        </Text>
        <Text style={textStyles.caption}>Sample data</Text>
        <View style={styles.keyNumbers}>
          {company.keyNumbers.map((item) => (
            // "accessible" makes a screen reader say the label and value together.
            <View key={item.label} style={styles.keyNumber} accessible>
              <Text style={textStyles.caption}>{item.label}</Text>
              <Text style={textStyles.number}>{item.value}</Text>
            </View>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 16, gap: 32 },
  section: { gap: 8 },
  keyNumbers: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
  keyNumber: { flexGrow: 1, flexBasis: '40%', gap: 4 },
});
