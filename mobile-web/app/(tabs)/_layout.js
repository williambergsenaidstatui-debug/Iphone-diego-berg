import { Tabs } from 'expo-router';
import { Navbar } from '../../src/shared/components';

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={() => <Navbar />}
      screenOptions={{ headerShown: false }}
    >
      <Tabs.Screen name="inicio" />
      <Tabs.Screen name="produtos" />
      <Tabs.Screen name="favoritos" />
      <Tabs.Screen name="carrinho" />
      <Tabs.Screen name="perfil" />
    </Tabs>
  );
}
