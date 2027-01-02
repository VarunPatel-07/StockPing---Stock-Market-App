import { Link, Stack, useLocalSearchParams } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';

import { ExpandableSection } from '../../components/ExpandableSection';
import { PriceChange } from '../../components/PriceChange';
import { PriceChart } from '../../components/PriceChart';
import { SectionHeading } from '../../components/SectionHeading';
import { colors, spacing, textStyles } from '../../components/theme';
import { companies } from '../../data/companies';
import { formatDate, formatPrice } from '../../lib/format';

export default function Company() {
  const { symbol } = useLocalSearchParams<{ symbol: string }>();
  const company = companies.find((item) => item.symbol === symbol);

  if (!company) {
    return (
      <View style={styles.notFound}>
        <Text style={textStyles.body}>Company not found</Text>
      </View>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.page}>
      <Stack.Screen options={{ title: company.symbol }} />

      <View style={styles.summary}>
        <Text style={textStyles.title} accessibilityRole="header">
          {company.name}
        </Text>
        <Text style={textStyles.largeNumber}>{formatPrice(company.price)}</Text>
        <View style={styles.priceDetails}>
          <PriceChange changePercent={company.changePercent} />
          <Text style={textStyles.caption}>Updated {formatDate(company.priceDate)}</Text>
        </View>
        <Text style={textStyles.caption}>Demo data{company.isSamplePrice && ' · Sample price'}</Text>
      </View>

      <View style={styles.section}>
        <SectionHeading title="What changed" />
        <Text style={textStyles.body}>{company.whatChanged}</Text>
        {company.resultsOut && (
          <Link href={`/results/${company.symbol}`} style={[textStyles.action, styles.link]}>
            See results
          </Link>
        )}
      </View>

      <View style={styles.section}>
        <SectionHeading title="Key numbers" note="Sample data" />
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

      <View style={styles.section}>
        <SectionHeading title={`Last ${company.recentPrices.length} trading days`} note="Sample data" />
        <PriceChart prices={company.recentPrices} />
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
  page: { paddingHorizontal: spacing.md, paddingBottom: spacing.xl },
  notFound: { padding: spacing.md },
  summary: { paddingVertical: spacing.lg, gap: spacing.xs },
  priceDetails: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'baseline', columnGap: spacing.sm },
  section: {
    gap: spacing.md,
    paddingVertical: spacing.lg,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: colors.line,
  },
  // The padding makes the link easy to tap. The negative margin keeps the gap around it small.
  link: { paddingVertical: spacing.md, marginVertical: -spacing.md },
  keyNumbers: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  keyNumber: { flexGrow: 1, flexBasis: '40%', gap: spacing.xs },
});
