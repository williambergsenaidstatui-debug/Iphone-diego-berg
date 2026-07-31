import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState, ProductCard } from '../../../shared/components';
import { theme } from '../../../shared/constants/theme';
import { filterProducts } from '../../../shared/data/products';
import { useStore } from '../../../shared/state/StoreProvider';
import { useProducts } from '../hooks/useProducts';

const families = ['', 'Base', 'Plus', 'Pro', 'Pro Max'];

export default function ProductListScreen() {
  const { width } = useWindowDimensions();
  const { search, setSearch, family, setFamily } = useProducts();
  const { dispatch, isFavorite } = useStore();
  const products = filterProducts({ search, family });
  const columns = width >= 1050 ? 3 : width >= 650 ? 2 : 1;

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.eyebrow}>CATÁLOGO DLW</Text>
        <Text style={styles.title}>Encontre o iPhone{'\n'}para o seu ritmo.</Text>
        <TextInput accessibilityLabel="Pesquisar iPhone" onChangeText={setSearch} placeholder="Pesquisar modelo ou condição" placeholderTextColor={theme.colors.muted} style={styles.search} value={search} />
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filters}>
          {families.map((item) => <Pressable key={item || 'todos'} onPress={() => setFamily(item)} style={[styles.chip, family === item && styles.chipActive]}><Text style={[styles.chipText, family === item && styles.chipTextActive]}>{item || 'Todos'}</Text></Pressable>)}
        </ScrollView>
        <Text style={styles.results}>{products.length} {products.length === 1 ? 'modelo encontrado' : 'modelos encontrados'}</Text>
        {products.length ? (
          <View style={styles.grid}>
            {products.map((product) => <View key={product.id} style={{ width: columns === 1 ? '100%' : `${100 / columns - 2}%` }}><ProductCard product={product} favorite={isFavorite(product.id)} onToggleFavorite={() => dispatch({ type: 'TOGGLE_FAVORITE', productId: product.id })} onPress={() => router.push(`/produto/${product.id}`)} /></View>)}
          </View>
        ) : <EmptyState title="Nenhum iPhone encontrado" description="Tente outra busca ou limpe os filtros." actionLabel="Limpar filtros" onAction={() => { setSearch(''); setFamily(''); }} />}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 },
  content: { alignSelf: 'center', maxWidth: 1180, padding: 20, paddingBottom: 50, width: '100%' },
  eyebrow: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 2, marginTop: 12 },
  title: { color: theme.colors.text, fontSize: 42, fontWeight: '900', letterSpacing: -2, lineHeight: 45, marginTop: 12 },
  search: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.md, borderWidth: 1, color: theme.colors.text, fontSize: 16, marginTop: 25, padding: 16 },
  filters: { gap: 9, paddingVertical: 15 },
  chip: { borderColor: theme.colors.border, borderRadius: theme.radius.pill, borderWidth: 1, paddingHorizontal: 17, paddingVertical: 10 },
  chipActive: { backgroundColor: theme.colors.text },
  chipText: { color: theme.colors.muted, fontWeight: '700' },
  chipTextActive: { color: theme.colors.background },
  results: { color: theme.colors.muted, fontSize: 13, marginBottom: 16 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
});
