import { Ionicons } from '@expo/vector-icons';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
import { formatCurrency } from '../data/products';

const phoneImage = require('../../../assets/hero-iphone.webp');

export function ProductCard({ product, favorite, onPress, onToggleFavorite }) {
  return (
    <Pressable onPress={onPress} style={({ pressed }) => [styles.card, pressed && styles.pressed]}>
      <View style={styles.imageWrap}>
        <Image source={phoneImage} resizeMode="contain" style={styles.image} />
        <Pressable accessibilityLabel={favorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'} onPress={(event) => { event.stopPropagation?.(); onToggleFavorite(); }} style={styles.favorite}>
          <Ionicons name={favorite ? 'heart' : 'heart-outline'} size={20} color={favorite ? theme.colors.accent : theme.colors.text} />
        </Pressable>
        <Text style={styles.badge}>{product.badge}</Text>
      </View>
      <Text style={styles.condition}>{product.condition}</Text>
      <Text style={styles.name}>{product.name}</Text>
      <Text numberOfLines={2} style={styles.description}>{product.description}</Text>
      <View style={styles.priceRow}><Text style={styles.price}>{formatCurrency(product.price)}</Text><Ionicons name="arrow-forward" size={19} color={theme.colors.accent} /></View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: { backgroundColor: theme.colors.surface, borderColor: theme.colors.border, borderRadius: theme.radius.lg, borderWidth: 1, flex: 1, minWidth: 260, overflow: 'hidden', padding: 16 },
  pressed: { opacity: 0.8, transform: [{ scale: 0.99 }] },
  imageWrap: { alignItems: 'center', backgroundColor: theme.colors.surfaceRaised, borderRadius: theme.radius.md, height: 220, justifyContent: 'center', overflow: 'hidden' },
  image: { height: '115%', width: '90%' },
  favorite: { backgroundColor: 'rgba(8,9,10,0.72)', borderRadius: 20, padding: 9, position: 'absolute', right: 10, top: 10 },
  badge: { backgroundColor: theme.colors.accent, borderRadius: theme.radius.pill, bottom: 10, color: theme.colors.background, fontSize: 11, fontWeight: '800', left: 10, paddingHorizontal: 10, paddingVertical: 5, position: 'absolute' },
  condition: { color: theme.colors.accent, fontSize: 11, fontWeight: '800', marginTop: 16, textTransform: 'uppercase' },
  name: { color: theme.colors.text, fontSize: 21, fontWeight: '800', marginTop: 5 },
  description: { color: theme.colors.muted, lineHeight: 20, marginTop: 7 },
  priceRow: { alignItems: 'center', flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },
  price: { color: theme.colors.text, fontSize: 19, fontWeight: '800' },
});
