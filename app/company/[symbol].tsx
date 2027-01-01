import { Link, useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

export default function Company() {
  const { symbol } = useLocalSearchParams<{ symbol: string }>();

  return (
    <View style={styles.screen}>
      <Text>{symbol}</Text>
      <Link href={`/results/${symbol}`}>See results</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16, gap: 16 },
});
