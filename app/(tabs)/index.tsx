import { Link } from 'expo-router';
import { StyleSheet, View } from 'react-native';

export default function MyStocks() {
  return (
    <View style={styles.screen}>
      <Link href="/company/TCS">Open TCS</Link>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
});
