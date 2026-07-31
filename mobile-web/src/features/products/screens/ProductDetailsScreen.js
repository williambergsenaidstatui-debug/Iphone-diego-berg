import { Ionicons } from '@expo/vector-icons';
import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { EmptyState } from '../../../shared/components';
import { theme } from '../../../shared/constants/theme';
import { formatCurrency, getProductById } from '../../../shared/data/products';
import { useStore } from '../../../shared/state/StoreProvider';

const phoneImage = require('../../../../assets/hero-iphone.webp');

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();
  const product = getProductById(Array.isArray(id) ? id[0] : id);
  const { dispatch, isFavorite } = useStore();
  const [storage, setStorage] = useState(product?.storage[0] ?? '');
  const [color, setColor] = useState(product?.colors.find((item) => item.available)?.label ?? '');
  const [condition] = useState(product?.condition ?? '');
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState('');
  if (!product) return <SafeAreaView style={styles.safe}><EmptyState title="Produto não encontrado" description="Este modelo não está mais disponível." actionLabel="Voltar ao catálogo" onAction={() => router.replace('/produtos')} /></SafeAreaView>;
  const addToCart = () => {
    dispatch({ type: 'ADD_TO_CART', item: { productId: product.id, name: product.name, price: product.price, storage, color, condition }, quantity });
    setMessage('Adicionado ao carrinho.');
  };
  return <SafeAreaView style={styles.safe}><ScrollView contentContainerStyle={styles.content}>
    <View style={styles.top}><Pressable onPress={() => router.back()} style={styles.icon}><Ionicons name="arrow-back" size={22} color={theme.colors.text} /></Pressable><Pressable onPress={() => dispatch({ type: 'TOGGLE_FAVORITE', productId: product.id })} style={styles.icon}><Ionicons name={isFavorite(product.id) ? 'heart' : 'heart-outline'} size={22} color={theme.colors.accent} /></Pressable></View>
    <View style={styles.layout}><View style={styles.visual}><Image source={phoneImage} resizeMode="contain" style={styles.image} /></View><View style={styles.info}>
      <Text style={styles.eyebrow}>{condition}</Text><Text style={styles.title}>{product.name}</Text><Text style={styles.price}>{formatCurrency(product.price)}</Text><Text style={styles.description}>{product.description}</Text>
      <OptionGroup label="Armazenamento" options={product.storage} selected={storage} onSelect={setStorage} />
      <Text style={styles.label}>Cor</Text><View style={styles.options}>{product.colors.filter((item) => item.available).map((item) => <Pressable key={item.id} onPress={() => setColor(item.label)} style={[styles.option, color === item.label && styles.optionActive]}><View style={[styles.swatch, { backgroundColor: item.hex }]} /><Text style={styles.optionText}>{item.label}</Text></Pressable>)}</View>
      <Text style={styles.label}>Quantidade</Text><View style={styles.quantity}><Pressable onPress={() => setQuantity(Math.max(1, quantity - 1))}><Ionicons name="remove" size={22} color={theme.colors.text} /></Pressable><Text style={styles.quantityText}>{quantity}</Text><Pressable onPress={() => setQuantity(Math.min(10, quantity + 1))}><Ionicons name="add" size={22} color={theme.colors.text} /></Pressable></View>
      <Pressable disabled={!product.inStock} onPress={addToCart} style={styles.primary}><Text style={styles.primaryText}>Adicionar ao carrinho</Text></Pressable>{!!message && <Text accessibilityLiveRegion="polite" style={styles.success}>{message}</Text>}
    </View></View>
  </ScrollView></SafeAreaView>;
}

function OptionGroup({ label, options, selected, onSelect }) {
  return <><Text style={styles.label}>{label}</Text><View style={styles.options}>{options.map((option) => <Pressable key={option} onPress={() => onSelect(option)} style={[styles.option, selected === option && styles.optionActive]}><Text style={styles.optionText}>{option}</Text></Pressable>)}</View></>;
}

const styles = StyleSheet.create({
  safe: { backgroundColor: theme.colors.background, flex: 1 }, content: { alignSelf: 'center', maxWidth: 1100, padding: 20, paddingBottom: 50, width: '100%' },
  top: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 15 }, icon: { backgroundColor: theme.colors.surface, borderRadius: 24, padding: 12 },
  layout: { flexDirection: 'row', flexWrap: 'wrap', gap: 28 }, visual: { alignItems: 'center', backgroundColor: theme.colors.surface, borderRadius: 32, flex: 1, justifyContent: 'center', minHeight: 430, minWidth: 300, overflow: 'hidden' }, image: { height: '115%', width: '100%' },
  info: { flex: 1, minWidth: 300, paddingVertical: 16 }, eyebrow: { color: theme.colors.accent, fontSize: 11, fontWeight: '900', letterSpacing: 2 }, title: { color: theme.colors.text, fontSize: 42, fontWeight: '900', letterSpacing: -2, marginTop: 8 }, price: { color: theme.colors.text, fontSize: 25, fontWeight: '800', marginTop: 12 }, description: { color: theme.colors.muted, fontSize: 16, lineHeight: 24, marginTop: 15 },
  label: { color: theme.colors.text, fontSize: 14, fontWeight: '800', marginBottom: 9, marginTop: 23 }, options: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 }, option: { alignItems: 'center', borderColor: theme.colors.border, borderRadius: theme.radius.pill, borderWidth: 1, flexDirection: 'row', gap: 8, paddingHorizontal: 14, paddingVertical: 10 }, optionActive: { borderColor: theme.colors.accent, borderWidth: 2 }, optionText: { color: theme.colors.text, fontSize: 12, fontWeight: '700' }, swatch: { borderColor: theme.colors.text, borderRadius: 8, borderWidth: 1, height: 16, width: 16 },
  quantity: { alignItems: 'center', alignSelf: 'flex-start', borderColor: theme.colors.border, borderRadius: theme.radius.pill, borderWidth: 1, flexDirection: 'row', gap: 22, paddingHorizontal: 14, paddingVertical: 10 }, quantityText: { color: theme.colors.text, fontSize: 16, fontWeight: '800' }, primary: { alignItems: 'center', backgroundColor: theme.colors.text, borderRadius: theme.radius.pill, marginTop: 28, padding: 17 }, primaryText: { color: theme.colors.background, fontWeight: '900' }, success: { color: theme.colors.success, fontWeight: '700', marginTop: 12, textAlign: 'center' },
});
