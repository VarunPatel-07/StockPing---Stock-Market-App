import { StyleSheet, Text, View } from 'react-native';

import { spacing, textStyles } from '../../components/theme';

export default function DemoControls() {
  return (
    <View style={styles.screen}>
      <Text style={textStyles.body}>Demo actions will appear here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.md },
});
