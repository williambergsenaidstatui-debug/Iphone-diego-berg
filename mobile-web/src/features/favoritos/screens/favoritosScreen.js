import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState, ProductCard } from '../../../shared/components';
import { theme } from '../../../shared/constants/theme';
import { PRODUCTS } from '../../../shared/data/products';
import { useStore } from '../../../shared/state/StoreProvider';

export default function FavoritosScreen() {
  const { state, dispatch, isFavorite } = useStore();
  const products = PRODUCTS.filter((product) => state.favoriteIds.includes(product.id));
  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.content}><Text style={styles.eyebrow}>SUA SELEÇÃO</Text><Text style={styles.title}>Favoritos</Text>{products.length ? <View style={styles.grid}>{products.map((product) => <ProductCard key={product.id} product={product} favorite={isFavorite(product.id)} onToggleFavorite={() => dispatch({ type: 'TOGGLE_FAVORITE', productId: product.id })} onPress={() => router.push(`/produto/${product.id}`)} />)}</View> : <EmptyState icon="heart-outline" title="Sua lista está vazia" description="Salve os modelos que fazem sentido para comparar depois." actionLabel="Explorar catálogo" onAction={() => router.push('/produtos')} />}</ScrollView></SafeAreaView>;
}
const styles = StyleSheet.create({ safe: { backgroundColor: theme.colors.background, flex: 1 }, content: { alignSelf: 'center', maxWidth: 1180, padding: 20, width: '100%' }, eyebrow: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 2, marginTop: 12 }, title: { color: theme.colors.text, fontSize: 44, fontWeight: '900', marginBottom: 24, marginTop: 8 }, grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 } });
