import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';

export function EmptyState({ icon = 'phone-portrait-outline', title, description, actionLabel, onAction }) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={36} color={theme.colors.accent} />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.description}>{description}</Text>
      {onAction && <Pressable onPress={onAction} style={styles.button}><Text style={styles.buttonText}>{actionLabel}</Text></Pressable>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.lg, borderWidth: 1, margin: 20, padding: 32 },
  title: { color: theme.colors.text, fontSize: 22, fontWeight: '800', marginTop: 16 },
  description: { color: theme.colors.muted, lineHeight: 22, marginTop: 8, textAlign: 'center' },
  button: { backgroundColor: theme.colors.text, borderRadius: theme.radius.pill, marginTop: 20, paddingHorizontal: 22, paddingVertical: 13 },
  buttonText: { color: theme.colors.background, fontWeight: '800' },
});
