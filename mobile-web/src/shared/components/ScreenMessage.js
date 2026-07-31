import { SafeAreaView, StyleSheet, Text, View } from 'react-native';
import { DlwLogo } from './DlwLogo';
import { theme } from '../constants/theme';

export function ScreenMessage({ pageLabel, title, description, children }) {
  return <SafeAreaView style={styles.safeArea}><View style={styles.card}><DlwLogo />{pageLabel ? <Text style={styles.pageLabel}>{pageLabel}</Text> : null}<Text style={styles.title}>{title}</Text>{description ? <Text style={styles.description}>{description}</Text> : null}{children}</View></SafeAreaView>;
}

const styles = StyleSheet.create({
  safeArea: { backgroundColor: theme.colors.background, flex: 1, justifyContent: 'center', padding: 16 },
  card: { alignSelf: 'center', backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.lg, borderWidth: 1, maxWidth: 560, padding: 28, width: '100%' },
  pageLabel: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 2, marginBottom: 10, marginTop: 28 },
  title: { color: theme.colors.text, fontSize: 34, fontWeight: '900' },
  description: { color: theme.colors.muted, fontSize: 16, lineHeight: 23, marginTop: 10 },
});
