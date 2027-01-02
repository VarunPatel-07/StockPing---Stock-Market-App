import { useLocalSearchParams } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { spacing, textStyles } from '../../components/theme';

export default function Results() {
  const { symbol } = useLocalSearchParams<{ symbol: string }>();

  return (
    <View style={styles.screen}>
      <Text style={textStyles.title}>{symbol} results</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, padding: spacing.md },
});
