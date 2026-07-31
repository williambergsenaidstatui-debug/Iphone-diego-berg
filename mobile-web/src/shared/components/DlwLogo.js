import { StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';

export function DlwLogo({ compact = false }) {
  return (
    <View style={styles.row}>
      <View style={[styles.mark, compact && styles.markCompact]}>
        <Text style={[styles.markText, compact && styles.markTextCompact]}>DLW</Text>
      </View>
      {!compact && <Text style={styles.signature}>Dream Less. Work.</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  row: { alignItems: 'center', flexDirection: 'row', gap: 10 },
  mark: { alignItems: 'center', backgroundColor: theme.colors.text, borderRadius: 22, height: 44, justifyContent: 'center', width: 44 },
  markCompact: { height: 34, width: 34 },
  markText: { color: theme.colors.background, fontSize: 12, fontWeight: '900' },
  markTextCompact: { fontSize: 9 },
  signature: { color: theme.colors.text, fontSize: 14, fontWeight: '700' },
});
