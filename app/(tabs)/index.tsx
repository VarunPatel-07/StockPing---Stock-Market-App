import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { textStyles } from '../../components/theme';
import { companies } from '../../data/companies';
import { formatChange, formatDate, formatPrice } from '../../lib/format';

export default function MyStocks() {
  return (
    <View style={styles.screen}>
      <Text style={textStyles.caption}>Demo data</Text>
      {companies.map((company) => (
        <View key={company.symbol}>
          <Text style={textStyles.title}>{company.name}</Text>
          <Text style={textStyles.number}>
            {formatPrice(company.price)} {formatChange(company.changePercent)}
          </Text>
          <Text style={textStyles.caption}>{formatDate(company.priceDate)}</Text>
        </View>
      ))}
      <Link href="/company/TCS" style={textStyles.action}>
        Open TCS
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 8 },
});
