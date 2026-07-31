import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { Sidebar } from '../src/shared/components';

export default function RootLayout() {
  return (
    <>
      <Sidebar />
      <Stack screenOptions={{ headerShown: false }} />
      <StatusBar style="auto" />
    </>
  );
}
