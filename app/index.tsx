import { StyleSheet, Text, View } from 'react-native';

export default function MyStocks() {
  return (
    <View style={styles.screen}>
      <Text>StockPing is running</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFFFFF',
  },
});
