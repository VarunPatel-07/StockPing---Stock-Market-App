import { Link, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ExpandableSection } from '../../components/ExpandableSection';
import { PriceChange } from '../../components/PriceChange';
import { PriceChart } from '../../components/PriceChart';
import { spacing, textStyles } from '../../components/theme';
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
          <Link href={`/results/${company.symbol}`} style={[textStyles.action, styles.link]}>
            See results
          </Link>
        )}
      </View>

      <View style={styles.section}>
        <Text style={textStyles.heading} accessibilityRole="header">
          Recent prices
        </Text>
        <Text style={textStyles.caption}>Sample data</Text>
        <PriceChart prices={company.recentPrices} />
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

      <View>
        <ExpandableSection title="About the company">
          <Text style={textStyles.body}>{company.about}</Text>
        </ExpandableSection>
        <ExpandableSection title="What the key numbers mean">
          <Text style={textStyles.body}>Market cap: the total value of all the company's shares.</Text>
          <Text style={textStyles.body}>
            Price to earnings: the share price divided by the yearly profit per share.
          </Text>
          <Text style={textStyles.body}>
            52-week high and low: the highest and lowest share price in the past year.
          </Text>
        </ExpandableSection>
        <ExpandableSection title="Where this data comes from">
          <Text style={textStyles.body}>
            This is a demo. Prices are saved in the app and are not live. Anything marked "Sample" is made up.
          </Text>
        </ExpandableSection>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { padding: spacing.md, gap: spacing.xl },
  section: { gap: spacing.sm },
  // Makes the link about 50 points tall, so it is easy to tap.
  link: { paddingVertical: spacing.md },
  keyNumbers: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  keyNumber: { flexGrow: 1, flexBasis: '40%', gap: spacing.xs },
});
