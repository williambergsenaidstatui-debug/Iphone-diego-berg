import { SafeAreaView, StyleSheet, Text, View } from 'react-native';

import { colors } from '../constants/colors';

export function ScreenMessage({ pageLabel, title, description, children }) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.card}>
        {pageLabel ? <Text style={styles.pageLabel}>{pageLabel}</Text> : null}
        <Text style={styles.title}>{title}</Text>
        {description ? (
          <Text style={styles.description}>{description}</Text>
        ) : null}
        {children}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    backgroundColor: colors.background,
    flex: 1,
    justifyContent: 'center',
    padding: 16,
  },
  card: {
    alignSelf: 'center',
    backgroundColor: colors.surface,
    borderRadius: 16,
    elevation: 3,
    maxWidth: 520,
    padding: 24,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    width: '100%',
  },
  pageLabel: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  title: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '700',
  },
  description: {
    color: colors.muted,
    fontSize: 16,
    lineHeight: 23,
    marginTop: 10,
  },
});
