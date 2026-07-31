import assert from 'node:assert/strict';
import { access, readFile } from 'node:fs/promises';

const read = (file) => readFile(new URL(`../${file}`, import.meta.url), 'utf8');
const exists = async (file) => {
  try {
    await access(new URL(`../${file}`, import.meta.url));
    return true;
  } catch {
    return false;
  }
};

const packageJson = JSON.parse(await read('package.json'));
const appJson = JSON.parse(await read('app.json'));
assert.equal(packageJson.main, 'expo-router/entry');
assert.ok(appJson.expo.plugins.includes('expo-router'));

const required = [
  'app/_layout.js',
  'app/index.js',
  'app/(tabs)/_layout.js',
  'app/(tabs)/inicio.js',
  'app/(tabs)/produtos.js',
  'app/(tabs)/favoritos.js',
  'app/(tabs)/carrinho.js',
  'app/(tabs)/perfil.js',
  'app/produto/[id].js',
  'src/shared/constants/theme.js',
  'src/shared/data/products.js',
  'src/shared/state/store.js',
  'src/shared/state/StoreProvider.js',
  'src/shared/components/DlwLogo.js',
  'src/shared/components/ProductCard.js',
  'src/shared/components/EmptyState.js',
  'src/features/home/screens/HomeScreen.js',
  'src/features/products/screens/ProductListScreen.js',
  'src/features/products/screens/ProductDetailsScreen.js',
  'src/features/favoritos/screens/favoritosScreen.js',
  'src/features/cart/screens/CartScreen.js',
];

await Promise.all(required.map((file) => access(new URL(`../${file}`, import.meta.url))));

for (const removed of [
  'app/(tabs)/servicos.js',
  'app/(tabs)/agendamentos/index.js',
  'app/servico/[id].js',
  'src/features/pet-services',
  'src/features/appointments',
  'assets/paw-navbar-icon.png',
]) {
  assert.equal(await exists(removed), false, `Arquivo antigo ainda existe: ${removed}`);
}

const tabs = await read('app/(tabs)/_layout.js');
for (const tab of ['inicio', 'produtos', 'favoritos', 'carrinho', 'perfil']) {
  assert.ok(tabs.includes(`name="${tab}"`), `Aba ausente: ${tab}`);
}
assert.doesNotMatch(tabs, /servicos|agendamentos/i);

const provider = await read('src/shared/state/StoreProvider.js');
assert.match(provider, /export function StoreProvider/);
assert.match(provider, /export function useStore/);

const catalog = await read('src/features/products/screens/ProductListScreen.js');
assert.match(catalog, /search/i);
assert.match(catalog, /family/i);

const details = await read('src/features/products/screens/ProductDetailsScreen.js');
for (const contract of ['storage', 'color', 'condition', 'ADD_TO_CART']) {
  assert.ok(details.includes(contract), `Detalhes sem contrato: ${contract}`);
}

const cart = await read('src/features/cart/screens/CartScreen.js');
for (const action of ['SET_QUANTITY', 'REMOVE_FROM_CART', 'cartSubtotal']) {
  assert.ok(cart.includes(action), `Carrinho sem contrato: ${action}`);
}

const sources = await Promise.all(required.filter((file) => file.endsWith('.js')).map(read));
assert.doesNotMatch(sources.join('\n'), /petshop|banho|tosa|agendamento|PawIcon/i);

console.log('Estrutura DLW e rotas do Expo Router validadas.');
