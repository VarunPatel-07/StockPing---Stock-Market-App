import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { textStyles } from '../../components/theme';

export default function Company() {
  const { symbol } = useLocalSearchParams<{ symbol: string }>();

  return (
    <View style={styles.screen}>
      <Text style={textStyles.title}>{symbol}</Text>
      <Text style={textStyles.largeNumber}>₹2,506.00</Text>
      <Text style={textStyles.caption}>Demo data</Text>
      <Link href={`/results/${symbol}`} style={textStyles.action}>
        See results
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 8 },
});
