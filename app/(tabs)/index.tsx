import { Link } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { colors, textStyles } from '../../components/theme';

export default function MyStocks() {
  return (
    <View style={styles.screen}>
      <Text style={textStyles.caption}>Demo data</Text>
      <Text style={textStyles.title}>TCS</Text>
      <Text style={textStyles.number}>₹2,506.00</Text>
      <Text style={[textStyles.number, styles.priceDown]}>-0.51%</Text>
      <Link href="/company/TCS" style={textStyles.action}>
        Open TCS
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 8 },
  priceDown: { color: colors.red },
});
