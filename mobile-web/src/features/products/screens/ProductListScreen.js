import { useRouter } from 'expo-router';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { AppButton } from '../../../shared/components';
import { colors } from '../../../shared/constants/colors';
import { useProducts } from '../hooks/useProducts';

export default function ProductListScreen() {
  const router = useRouter();
  const { products, loading, error, reload } = useProducts();

  if (loading) {
    return (
      <SafeAreaView style={styles.center}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.statusText}>Carregando produtos...</Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.error}>{error}</Text>
        <AppButton title="Tentar novamente" onPress={reload} />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={products}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.list}
        ListHeaderComponent={
          <View>
            <Text style={styles.pageLabel}>Você está em Produtos</Text>
            <Text style={styles.heading}>Produtos disponíveis</Text>
          </View>
        }
        ListEmptyComponent={
          <Text style={styles.statusText}>Nenhum produto encontrado.</Text>
        }
        renderItem={({ item }) => (
          <Pressable
            onPress={() => router.push(`/produto/${item.id}`)}
            style={({ pressed }) => [
              styles.card,
              pressed && styles.cardPressed,
            ]}
          >
            <Text style={styles.productTitle}>{item.nome}</Text>
            <Text style={styles.description}>
              {item.descricao ?? 'Sem descrição'}
            </Text>
            <Text style={styles.price}>R$ {item.valor}</Text>
          </Pressable>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.background,
    flex: 1,
  },
  center: {
    alignItems: 'center',
    backgroundColor: colors.background,
    flex: 1,
    gap: 16,
    justifyContent: 'center',
    padding: 24,
  },
  list: {
    alignSelf: 'center',
    gap: 12,
    maxWidth: 720,
    padding: 16,
    width: '100%',
  },
  heading: {
    color: colors.text,
    fontSize: 26,
    fontWeight: '700',
    marginBottom: 6,
  },
  pageLabel: {
    color: colors.primary,
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
  },
  card: {
    backgroundColor: colors.surface,
    borderRadius: 14,
    elevation: 2,
    padding: 18,
  },
  cardPressed: {
    opacity: 0.8,
  },
  productTitle: {
    color: colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
  description: {
    color: colors.muted,
    fontSize: 15,
    marginTop: 6,
  },
  price: {
    color: colors.primary,
    fontSize: 17,
    fontWeight: '700',
    marginTop: 12,
  },
  statusText: {
    color: colors.muted,
    fontSize: 16,
  },
  error: {
    color: colors.danger,
    fontSize: 16,
    textAlign: 'center',
  },
});
