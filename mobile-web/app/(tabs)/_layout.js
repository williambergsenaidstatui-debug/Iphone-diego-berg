import { Tabs } from 'expo-router';
import { Navbar } from '../../src/shared/components';

export default function TabsLayout() {
  return (

    <Tabs
        tabBar={() => <Navbar />}
        screenOptions={{
            headerTitleAlign: 'center',
        }}
        >

        <Tabs.Screen name="inicio" />
        <Tabs.Screen name="agendamentos" />
        <Tabs.Screen name="produtos" />
        <Tabs.Screen name="servicos" />
        <Tabs.Screen name="carrinho" />
        <Tabs.Screen name="favoritos" />
        <Tabs.Screen name="perfil" />

    </Tabs>
  );
}
