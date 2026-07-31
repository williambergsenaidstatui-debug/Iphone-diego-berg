import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

const packageJson = JSON.parse(
  await readFile(new URL('../package.json', import.meta.url), 'utf8'),
);
const appJson = JSON.parse(
  await readFile(new URL('../app.json', import.meta.url), 'utf8'),
);

assert.equal(packageJson.main, 'expo-router/entry');
assert.ok(packageJson.dependencies['expo-router']);
assert.ok(appJson.expo.plugins.includes('expo-router'));

const requiredSharedFiles = [
  '../src/shared/components/AppButton.js',
  '../src/shared/components/ScreenMessage.js',
  '../src/shared/components/index.js',
  '../src/shared/constants/colors.js',
  '../src/shared/services/api.js',
];

await Promise.all(
  requiredSharedFiles.map((file) =>
    readFile(new URL(file, import.meta.url), 'utf8'),
  ),
);

const requiredRoutes = [
  '../app/_layout.js',
  '../app/index.js',
  '../app/(auth)/_layout.js',
  '../app/(auth)/login.js',
  '../app/(auth)/cadastro.js',
  '../app/(tabs)/_layout.js',
  '../app/(tabs)/inicio.js',
  '../app/(tabs)/produtos.js',
  '../app/(tabs)/servicos.js',
  '../app/(tabs)/carrinho.js',
  '../app/(tabs)/favoritos.js',
  '../app/(tabs)/perfil.js',
  '../app/produto/[id].js',
  '../app/servico/[id].js',
  '../app/(tabs)/agendamentos/index.js',
  '../app/pedidos/index.js',
  '../app/pedidos/[id].js',
  '../app/checkout/endereco.js',
  '../app/checkout/pagamento.js',
  '../app/checkout/confirmacao.js',
];

const requiredFeatures = [
  '../src/features/auth/index.js',
  '../src/features/auth/screens/LoginScreen.js',
  '../src/features/auth/screens/RegisterScreen.js',
  '../src/features/home/index.js',
  '../src/features/home/screens/HomeScreen.js',
  '../src/features/products/index.js',
  '../src/features/products/screens/ProductListScreen.js',
  '../src/features/products/screens/ProductDetailsScreen.js',
  '../src/features/products/services/productService.js',
  '../src/features/products/hooks/useProducts.js',
  '../src/features/pet-services/index.js',
  '../src/features/pet-services/screens/ServiceListScreen.js',
  '../src/features/pet-services/screens/ServiceDetailsScreen.js',
  '../src/features/appointments/index.js',
  '../src/features/appointments/screens/AppointmentListScreen.js',
  '../src/features/cart/index.js',
  '../src/features/cart/screens/CartScreen.js',
  '../src/features/favoritos/index.js',
  '../src/features/favoritos/screens/favoritosScreen.js',
  '../src/features/checkout/index.js',
  '../src/features/checkout/screens/AddressScreen.js',
  '../src/features/checkout/screens/PaymentScreen.js',
  '../src/features/checkout/screens/ConfirmationScreen.js',
  '../src/features/orders/index.js',
  '../src/features/orders/screens/OrderListScreen.js',
  '../src/features/orders/screens/OrderDetailsScreen.js',
  '../src/features/profile/index.js',
  '../src/features/profile/screens/ProfileScreen.js',
];

await Promise.all(
  [...requiredRoutes, ...requiredFeatures].map((file) =>
    readFile(new URL(file, import.meta.url), 'utf8'),
  ),
);

const rootRoute = await readFile(
  new URL('../app/index.js', import.meta.url),
  'utf8',
);
assert.match(rootRoute, /Redirect/);

const productsRoute = await readFile(
  new URL('../app/(tabs)/produtos.js', import.meta.url),
  'utf8',
);
assert.match(productsRoute, /ProductListScreen/);

const pawIcon = await readFile(
  new URL('../src/shared/components/PawIcon.js', import.meta.url),
  'utf8',
);
assert.match(pawIcon, /Image/);
assert.match(pawIcon, /paw-navbar-icon\.png/);
await readFile(new URL('../assets/paw-navbar-icon.png', import.meta.url));

const sidebar = await readFile(
  new URL('../src/shared/components/Sidebar.js', import.meta.url),
  'utf8',
);
assert.match(sidebar, /export function Sidebar/);
assert.match(sidebar, /setOpen/);
assert.doesNotMatch(sidebar, /<text>/);

const appLayout = await readFile(
  new URL('../app/_layout.js', import.meta.url),
  'utf8',
);
assert.match(appLayout, /Sidebar/);

const readme = await readFile(
  new URL('../README.md', import.meta.url),
  'utf8',
);

for (const section of [
  '## Instalação',
  '## Estrutura do projeto',
  '## Como criar uma funcionalidade',
  '## Fluxo dos dados',
  '## Conexão com o Laravel',
]) {
  assert.ok(readme.includes(section), `README sem a seção: ${section}`);
}

const expectedPageLabels = new Map([
  ['../src/features/home/screens/HomeScreen.js', 'Você está na Home'],
  ['../src/features/auth/screens/LoginScreen.js', 'Você está no Login'],
  ['../src/features/auth/screens/RegisterScreen.js', 'Você está no Cadastro'],
  [
    '../src/features/products/screens/ProductListScreen.js',
    'Você está em Produtos',
  ],
  [
    '../src/features/products/screens/ProductDetailsScreen.js',
    'Você está em Detalhes do produto',
  ],
  [
    '../src/features/pet-services/screens/ServiceListScreen.js',
    'Você está em Serviços',
  ],
  [
    '../src/features/pet-services/screens/ServiceDetailsScreen.js',
    'Você está em Detalhes do serviço',
  ],
  [
    '../src/features/appointments/screens/AppointmentListScreen.js',
    'Você está em Agendamentos',
  ],
  ['../src/features/cart/screens/CartScreen.js', 'Você está no Carrinho'],
  [
    '../src/features/checkout/screens/AddressScreen.js',
    'Você está no Endereço',
  ],
  [
    '../src/features/checkout/screens/PaymentScreen.js',
    'Você está no Pagamento',
  ],
  [
    '../src/features/checkout/screens/ConfirmationScreen.js',
    'Você está na Confirmação',
  ],
  [
    '../src/features/orders/screens/OrderListScreen.js',
    'Você está em Pedidos',
  ],
  [
    '../src/features/orders/screens/OrderDetailsScreen.js',
    'Você está em Detalhes do pedido',
  ],
  ['../src/features/profile/screens/ProfileScreen.js', 'Você está no Perfil'],
]);

for (const [file, label] of expectedPageLabels) {
  const source = await readFile(new URL(file, import.meta.url), 'utf8');
  assert.ok(source.includes(label), `${file} sem o rótulo: ${label}`);
}

console.log('Configuração do Expo Router validada.');
