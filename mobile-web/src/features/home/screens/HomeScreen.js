import { router } from 'expo-router';
import { Image, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { DlwLogo, ProductCard } from '../../../shared/components';
import { theme } from '../../../shared/constants/theme';
import { PRODUCTS } from '../../../shared/data/products';
import { useStore } from '../../../shared/state/StoreProvider';

const hero = require('../../../../assets/hero-iphone.webp');

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const { dispatch, isFavorite } = useStore();
  const featured = PRODUCTS.filter((product) => product.featured).slice(0, width > 900 ? 4 : 2);

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.header}><DlwLogo /><Text style={styles.edition}>SELEÇÃO 2026</Text></View>
        <View style={[styles.hero, width > 760 && styles.heroWide]}>
          <View style={styles.heroCopy}>
            <Text style={styles.eyebrow}>TECNOLOGIA COM PROPÓSITO</Text>
            <Text style={styles.title}>Seu próximo{'\n'}<Text style={styles.titleMuted}>iPhone.</Text></Text>
            <Text style={styles.subtitle}>Curadoria, procedência e tecnologia para transformar planos em trabalho bem feito.</Text>
            <Pressable onPress={() => router.push('/produtos')} style={styles.primary}><Text style={styles.primaryText}>Explorar catálogo</Text></Pressable>
          </View>
          <View style={styles.phoneGlow}><Image source={hero} resizeMode="contain" style={styles.phone} /></View>
        </View>
        <View style={styles.trust}>
          {['Procedência real', 'Garantia DLW', 'Envio protegido', 'Suporte humano'].map((item) => <View key={item} style={styles.trustItem}><Text style={styles.trustDot}>●</Text><Text style={styles.trustText}>{item}</Text></View>)}
        </View>
        <View style={styles.sectionHeader}><View><Text style={styles.eyebrow}>ESCOLHAS QUE FAZEM SENTIDO</Text><Text style={styles.sectionTitle}>Destaques DLW</Text></View><Pressable onPress={() => router.push('/produtos')}><Text style={styles.link}>Ver todos</Text></Pressable></View>
        <View style={styles.grid}>
          {featured.map((product) => <ProductCard key={product.id} product={product} favorite={isFavorite(product.id)} onToggleFavorite={() => dispatch({ type: 'TOGGLE_FAVORITE', productId: product.id })} onPress={() => router.push(`/produto/${product.id}`)} />)}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 },
  content: { alignSelf: 'center', maxWidth: 1180, padding: 20, paddingBottom: 50, width: '100%' },
  header: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18 },
  edition: { color: theme.colors.muted, fontSize: 10, letterSpacing: 2 },
  hero: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: 34, borderWidth: 1, minHeight: 630, overflow: 'hidden', padding: 28 },
  heroWide: { flexDirection: 'row', minHeight: 570 },
  heroCopy: { flex: 1, justifyContent: 'center', zIndex: 2 },
  eyebrow: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', letterSpacing: 2 },
  title: { color: theme.colors.text, fontSize: 62, fontWeight: '900', letterSpacing: -3, lineHeight: 62, marginTop: 16 },
  titleMuted: { color: theme.colors.muted },
  subtitle: { color: theme.colors.muted, fontSize: 17, lineHeight: 26, marginTop: 22, maxWidth: 480 },
  primary: { alignSelf: 'flex-start', backgroundColor: theme.colors.text, borderRadius: theme.radius.pill, marginTop: 28, paddingHorizontal: 22, paddingVertical: 15 },
  primaryText: { color: theme.colors.background, fontWeight: '800' },
  phoneGlow: { alignItems: 'center', flex: 1, justifyContent: 'center', minHeight: 320 },
  phone: { height: '125%', width: '125%' },
  trust: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, marginVertical: 28 },
  trustItem: { alignItems: 'center', borderColor: theme.colors.border, borderRadius: theme.radius.pill, borderWidth: 1, flexDirection: 'row', gap: 8, paddingHorizontal: 14, paddingVertical: 10 },
  trustDot: { color: theme.colors.accent, fontSize: 9 },
  trustText: { color: theme.colors.text, fontSize: 12, fontWeight: '700' },
  sectionHeader: { alignItems: 'flex-end', flexDirection: 'row', justifyContent: 'space-between', marginBottom: 18, marginTop: 15 },
  sectionTitle: { color: theme.colors.text, fontSize: 34, fontWeight: '900', marginTop: 7 },
  link: { color: theme.colors.accent, fontWeight: '800' },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 16 },
});
