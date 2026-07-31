import { Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { theme } from '../constants/theme';
import { useStore } from '../state/StoreProvider';

const items = [
  { label: 'Início', icon: 'home-outline', active: 'home', route: '/inicio' },
  { label: 'Catálogo', icon: 'grid-outline', active: 'grid', route: '/produtos' },
  { label: 'Favoritos', icon: 'heart-outline', active: 'heart', route: '/favoritos' },
  { label: 'Carrinho', icon: 'bag-outline', active: 'bag', route: '/carrinho' },
  { label: 'Perfil', icon: 'person-outline', active: 'person', route: '/perfil' },
];

export function Navbar() {
  const pathname = usePathname();
  const { count } = useStore();
  return (
    <View style={styles.bar}>
      {items.map((item) => {
        const selected = pathname.includes(item.route);
        return (
          <Pressable key={item.route} onPress={() => router.replace(item.route)} style={styles.item}>
            <View>
              <Ionicons name={selected ? item.active : item.icon} size={22} color={selected ? theme.colors.accent : theme.colors.muted} />
              {item.route === '/carrinho' && count > 0 && <Text style={styles.count}>{count}</Text>}
            </View>
            <Text style={[styles.label, selected && styles.selected]}>{item.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  bar: { backgroundColor: '#101113', borderTopColor: theme.colors.border, borderTopWidth: 1, flexDirection: 'row', height: 76, justifyContent: 'space-around', paddingBottom: 10, paddingTop: 9 },
  item: { alignItems: 'center', flex: 1, gap: 4 },
  label: { color: theme.colors.muted, fontSize: 10, fontWeight: '600' },
  selected: { color: theme.colors.accent },
  count: { backgroundColor: theme.colors.accent, borderRadius: 10, color: theme.colors.background, fontSize: 9, fontWeight: '900', minWidth: 17, paddingHorizontal: 4, paddingVertical: 2, position: 'absolute', right: -10, textAlign: 'center', top: -6 },
});
