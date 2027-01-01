import { StyleSheet, Text, View } from 'react-native';

export default function DemoControls() {
  return (
    <View style={styles.screen}>
      <Text>Demo actions will appear here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: 16 },
});
