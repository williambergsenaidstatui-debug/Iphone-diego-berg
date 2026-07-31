import { useState } from 'react';
import { Pressable, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { PawIcon } from './PawIcon';

const activeColor = '#07bebb';
const mutedColor = '#8f9aa3';

function NavItem({ compact, icon, label, route }) {
  const [hovered, setHovered] = useState(false);
  const color = hovered ? activeColor : mutedColor;

  return (
    <Pressable
      style={[styles.item, compact ? styles.itemCompact : styles.itemDesktop, styles.navButton]}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPress={() => router.push(route)}
    >
      <Ionicons name={icon} size={24} color={color} />
      <Text
        numberOfLines={1}
        style={[styles.text, compact && styles.textCompact]}
      >
        {label}
      </Text>
    </Pressable>
  );
}

function CenterNavItem({ compact }) {
  const [hovered, setHovered] = useState(false);
  const size = compact
    ? hovered ? 104 : 94
    : hovered ? 165 : 150;

  return (
    <Pressable
      style={[
        styles.item,
        compact ? styles.itemCompact : styles.itemDesktop,
        compact ? styles.centerItemCompact : styles.centerItem,
      ]}
      onHoverIn={() => setHovered(true)}
      onHoverOut={() => setHovered(false)}
      onPress={() => router.push('/servicos')}
    >
      <PawIcon size={size} />
    </Pressable>
  );
}

export function Navbar() {
  const { width } = useWindowDimensions();
  const compact = width < 600;

  return (
    <View style={[styles.navbar, compact && styles.navbarCompact]}>
      <NavItem compact={compact} icon="home" label="Início" route="/inicio" />
      <NavItem compact={compact} icon="calendar-outline" label="Agendamentos" route="/agendamentos" />

      <CenterNavItem compact={compact} />

      <NavItem compact={compact} icon="heart-outline" label="Favoritos" route="/favoritos" />
      <NavItem compact={compact} icon="person-outline" label="Perfil" route="/perfil" />
    </View>
  );
}

const styles = StyleSheet.create({
  navbar: {
    alignItems: 'center',
    backgroundColor: 'white',
    borderTopColor: '#e0e0e0',
    borderTopWidth: 1,
    flexDirection: 'row',
    height: 86,
    justifyContent: 'space-around',
    overflow: 'visible',
    paddingBottom: 12,
    paddingTop: 8,
  },
  navbarCompact: {
    paddingHorizontal: 0,
  },
  item: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  itemDesktop: {
    minWidth: 78,
  },
  itemCompact: {
    flex: 1,
    minWidth: 0,
  },
  navButton: {
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 6,
  },
  centerItem: {
    marginTop: -46,
  },
  centerItemCompact: {
    marginTop: -38,
  },
  text: {
    color: '#313943',
    fontSize: 12,
    marginTop: 4,
  },
  textCompact: {
    fontSize: 10,
    lineHeight: 12,
    maxWidth: 74,
    textAlign: 'center',
  },
});
