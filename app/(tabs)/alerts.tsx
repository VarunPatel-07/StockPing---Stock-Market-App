import { StyleSheet, Text, View } from 'react-native';

export default function Alerts() {
  return (
    <View style={styles.screen}>
      <Text>No alerts yet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
});
