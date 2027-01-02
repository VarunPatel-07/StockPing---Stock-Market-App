import { StyleSheet, Text, View } from 'react-native';

import { spacing, textStyles } from '../../components/theme';

export default function Alerts() {
  return (
    <View style={styles.screen}>
      <Text style={textStyles.body}>No alerts yet</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.md },
});
