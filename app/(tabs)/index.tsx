import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { textStyles } from '../../components/theme';
import { companies } from '../../data/companies';

export default function MyStocks() {
  return (
    <View style={styles.screen}>
      <Text style={textStyles.caption}>Demo data</Text>
      {companies.map((company) => (
        <Text key={company.symbol} style={textStyles.title}>
          {company.name}
        </Text>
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
