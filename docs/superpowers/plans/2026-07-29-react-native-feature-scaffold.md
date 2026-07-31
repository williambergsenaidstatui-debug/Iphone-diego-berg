# React Native Feature Scaffold Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transformar `mobile-web` em uma base navegável com Expo Router, organizada por funcionalidades e documentada para o usuário continuar o desenvolvimento.

**Architecture:** Os arquivos em `mobile-web/app` serão adaptadores pequenos entre o Expo Router e as telas em `mobile-web/src/features`. Cada funcionalidade será dona das suas telas e futuras regras; somente interface e infraestrutura genéricas ficarão em `src/shared`.

**Tech Stack:** Expo SDK 57, Expo Router, React 19, React Native 0.86, React Native Web, JavaScript e Axios.

## Global Constraints

- Usar Expo Router para navegação baseada em arquivos.
- Usar JavaScript (`.js`), sem TypeScript nesta etapa.
- Organizar implementação em `mobile-web/src/features`.
- Usar somente estado e Context do React inicialmente, sem Redux.
- Não inventar contratos de autenticação, pagamento ou agendamento ainda não definidos no Laravel.
- Não criar pastas vazias por antecipação.
- Preservar as alterações preexistentes em `mobile-web/package.json` e `mobile-web/package-lock.json`.

---

### Task 1: Configurar e testar a entrada do Expo Router

**Files:**
- Create: `mobile-web/scripts/check-structure.mjs`
- Modify: `mobile-web/package.json`
- Modify: `mobile-web/app.json`

**Interfaces:**
- Consumes: Expo SDK `~57.0.8` já declarado.
- Produces: entrada `expo-router/entry`, script `test:structure` e plugin `expo-router`.

- [ ] **Step 1: Escrever o teste estrutural que falha**

Criar `mobile-web/scripts/check-structure.mjs`:

```js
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

console.log('Configuração do Expo Router validada.');
```

- [ ] **Step 2: Executar o teste e confirmar a falha**

Run: `cd mobile-web; node scripts/check-structure.mjs`

Expected: FAIL porque `package.json.main` ainda aponta para `node_modules/expo/AppEntry.js`.

- [ ] **Step 3: Instalar e configurar o Expo Router**

Run: `cd mobile-web; npx.cmd expo install expo-router react-native-safe-area-context react-native-screens expo-linking expo-constants`

Alterar `package.json`:

```json
{
  "main": "expo-router/entry",
  "scripts": {
    "test:structure": "node scripts/check-structure.mjs"
  }
}
```

Manter todos os scripts e dependências já existentes. Em `app.json`, manter `expo-status-bar` e adicionar `expo-router` a `expo.plugins`.

- [ ] **Step 4: Executar o teste e o diagnóstico do Expo**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: PASS com `Configuração do Expo Router validada.`

Run: `cd mobile-web; npx.cmd expo-doctor`

Expected: todas as verificações compatíveis aprovadas.

- [ ] **Step 5: Commit**

```bash
git add mobile-web/package.json mobile-web/package-lock.json mobile-web/app.json mobile-web/scripts/check-structure.mjs
git commit -m "chore: configure Expo Router"
```

### Task 2: Criar infraestrutura compartilhada

**Files:**
- Create: `mobile-web/src/shared/components/AppButton.js`
- Create: `mobile-web/src/shared/components/ScreenMessage.js`
- Create: `mobile-web/src/shared/components/index.js`
- Create: `mobile-web/src/shared/constants/colors.js`
- Create: `mobile-web/src/shared/services/api.js`
- Modify: `mobile-web/scripts/check-structure.mjs`

**Interfaces:**
- Consumes: `axios.create` e componentes do React Native.
- Produces: `AppButton({ title, onPress })`, `ScreenMessage({ title, description })`, `colors` e instância `api`.

- [ ] **Step 1: Ampliar o teste estrutural para a camada compartilhada**

Adicionar a `check-structure.mjs`:

```js
const requiredSharedFiles = [
  '../src/shared/components/AppButton.js',
  '../src/shared/components/ScreenMessage.js',
  '../src/shared/components/index.js',
  '../src/shared/constants/colors.js',
  '../src/shared/services/api.js',
];

await Promise.all(
  requiredSharedFiles.map((file) => readFile(new URL(file, import.meta.url), 'utf8')),
);
```

- [ ] **Step 2: Executar o teste e confirmar a falha**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: FAIL com `ENOENT` para o primeiro arquivo compartilhado ausente.

- [ ] **Step 3: Criar os módulos compartilhados mínimos**

Criar `colors.js` com:

```js
export const colors = {
  background: '#eef2f8',
  surface: '#ffffff',
  primary: '#2563eb',
  text: '#1f2937',
  muted: '#4b5563',
  danger: '#b91c1c',
};
```

Criar `api.js` com uma única instância:

```js
import axios from 'axios';

const baseURL = process.env.EXPO_PUBLIC_API_URL ?? 'http://localhost:8000/api';

export const api = axios.create({
  baseURL,
  headers: { Accept: 'application/json' },
});
```

Criar `AppButton.js` como botão genérico usando `Pressable`, `Text` e `colors`. Criar `ScreenMessage.js` como container com título e descrição. Exportar ambos em `components/index.js`.

- [ ] **Step 4: Executar o teste**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: PASS.

- [ ] **Step 5: Commit**

```bash
git add mobile-web/src/shared mobile-web/scripts/check-structure.mjs
git commit -m "feat: add shared mobile infrastructure"
```

### Task 3: Criar funcionalidades e rotas navegáveis

**Files:**
- Create: `mobile-web/app/_layout.js`
- Create: `mobile-web/app/index.js`
- Create: `mobile-web/app/(auth)/_layout.js`
- Create: `mobile-web/app/(auth)/login.js`
- Create: `mobile-web/app/(auth)/cadastro.js`
- Create: `mobile-web/app/(tabs)/_layout.js`
- Create: `mobile-web/app/(tabs)/inicio.js`
- Create: `mobile-web/app/(tabs)/produtos.js`
- Create: `mobile-web/app/(tabs)/servicos.js`
- Create: `mobile-web/app/(tabs)/carrinho.js`
- Create: `mobile-web/app/(tabs)/perfil.js`
- Create: `mobile-web/app/produto/[id].js`
- Create: `mobile-web/app/servico/[id].js`
- Create: `mobile-web/app/agendamentos/index.js`
- Create: `mobile-web/app/pedidos/index.js`
- Create: `mobile-web/app/pedidos/[id].js`
- Create: `mobile-web/app/checkout/endereco.js`
- Create: `mobile-web/app/checkout/pagamento.js`
- Create: `mobile-web/app/checkout/confirmacao.js`
- Create: `mobile-web/src/features/auth/screens/LoginScreen.js`
- Create: `mobile-web/src/features/auth/screens/RegisterScreen.js`
- Create: `mobile-web/src/features/auth/index.js`
- Create: `mobile-web/src/features/home/screens/HomeScreen.js`
- Create: `mobile-web/src/features/home/index.js`
- Create: `mobile-web/src/features/products/screens/ProductListScreen.js`
- Create: `mobile-web/src/features/products/screens/ProductDetailsScreen.js`
- Create: `mobile-web/src/features/products/services/productService.js`
- Create: `mobile-web/src/features/products/hooks/useProducts.js`
- Create: `mobile-web/src/features/products/index.js`
- Create: `mobile-web/src/features/pet-services/screens/ServiceListScreen.js`
- Create: `mobile-web/src/features/pet-services/screens/ServiceDetailsScreen.js`
- Create: `mobile-web/src/features/pet-services/index.js`
- Create: `mobile-web/src/features/appointments/screens/AppointmentListScreen.js`
- Create: `mobile-web/src/features/appointments/index.js`
- Create: `mobile-web/src/features/cart/screens/CartScreen.js`
- Create: `mobile-web/src/features/cart/index.js`
- Create: `mobile-web/src/features/checkout/screens/AddressScreen.js`
- Create: `mobile-web/src/features/checkout/screens/PaymentScreen.js`
- Create: `mobile-web/src/features/checkout/screens/ConfirmationScreen.js`
- Create: `mobile-web/src/features/checkout/index.js`
- Create: `mobile-web/src/features/orders/screens/OrderListScreen.js`
- Create: `mobile-web/src/features/orders/screens/OrderDetailsScreen.js`
- Create: `mobile-web/src/features/orders/index.js`
- Create: `mobile-web/src/features/profile/screens/ProfileScreen.js`
- Create: `mobile-web/src/features/profile/index.js`
- Delete: `mobile-web/App.js`
- Modify: `mobile-web/scripts/check-structure.mjs`

**Interfaces:**
- Consumes: `ScreenMessage`, `api`, Expo Router `Stack`, `Tabs`, `Redirect` e `useLocalSearchParams`.
- Produces: rotas declaradas no design e exports públicos de cada funcionalidade.

- [ ] **Step 1: Ampliar o teste para rotas e funcionalidades**

Adicionar listas `requiredRoutes` e `requiredFeatures` ao teste. Para cada caminho listado na seção **Files**, usar `readFile` e exigir que os arquivos existam. Adicionar:

```js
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
```

- [ ] **Step 2: Executar o teste e confirmar a falha**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: FAIL com `ENOENT` para `app/_layout.js`.

- [ ] **Step 3: Criar layouts e adaptadores de rota**

O layout raiz deve retornar:

```jsx
<Stack screenOptions={{ headerShown: false }} />
```

`app/index.js` deve redirecionar para `/(tabs)/inicio`. O layout de autenticação deve usar `Stack`; o layout principal deve usar `Tabs` com as cinco telas. Cada arquivo de rota deve importar e exportar a tela da funcionalidade correspondente.

- [ ] **Step 4: Criar telas mínimas por funcionalidade**

Criar telas de autenticação, início, serviços, agendamentos, carrinho, checkout, pedidos e perfil usando `ScreenMessage`. Os textos devem explicar claramente qual funcionalidade o arquivo representa, sem simular regras ainda inexistentes.

Para telas de detalhes, usar `useLocalSearchParams()` e mostrar o `id` recebido. Cada `index.js` de funcionalidade deve exportar suas telas públicas por nome.

- [ ] **Step 5: Preservar o catálogo existente na funcionalidade de produtos**

Criar `productService.js`:

```js
import { api } from '../../../shared/services/api';

export async function listProducts() {
  const response = await api.get('/produtos');
  return response.data;
}
```

Criar `useProducts.js` expondo `{ products, loading, error, reload }`. O hook chama `listProducts`, cancela atualizações após desmontagem e converte falhas em `Não foi possível carregar os produtos.`.

Criar `ProductListScreen.js` com `FlatList`, estados de carregamento e erro e os campos `nome`, `descricao` e `valor` já usados em `App.js`. Criar `ProductDetailsScreen.js` exibindo o parâmetro da rota sem consultar um endpoint ainda não confirmado.

- [ ] **Step 6: Executar o teste estrutural**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: PASS.

- [ ] **Step 7: Remover a entrada antiga**

Excluir `mobile-web/App.js`, pois `expo-router/entry` passa a controlar a inicialização.

- [ ] **Step 8: Commit**

```bash
git add mobile-web/app mobile-web/src/features mobile-web/scripts/check-structure.mjs
git add -u mobile-web/App.js
git commit -m "feat: scaffold mobile features and routes"
```

### Task 4: Documentar e validar a base completa

**Files:**
- Modify: `mobile-web/README.md`
- Modify: `mobile-web/scripts/check-structure.mjs`
- Create: `mobile-web/.env.example`

**Interfaces:**
- Consumes: estrutura e scripts produzidos pelas tarefas anteriores.
- Produces: instruções de instalação, execução, arquitetura, criação de funcionalidades e conexão com Laravel.

- [ ] **Step 1: Adicionar exigências de documentação ao teste**

Adicionar:

```js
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
```

- [ ] **Step 2: Executar o teste e confirmar a falha**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: FAIL indicando a primeira seção ausente ou com codificação incorreta.

- [ ] **Step 3: Reescrever o README**

Documentar:

- pré-requisitos Node `~24.18.0`;
- comandos `npm.cmd install`, `npm.cmd start`, `npm.cmd run web` e `npm.cmd run android`;
- árvore resumida de `app`, `src/features` e `src/shared`;
- regra para decidir onde criar cada arquivo;
- exemplo completo de nova funcionalidade;
- fluxo `rota → tela → hook → service → api → Laravel`;
- uso de `EXPO_PUBLIC_API_URL`;
- diferença entre `localhost`, emulador e dispositivo físico;
- comando `npm.cmd run test:structure`.

Criar `.env.example`:

```dotenv
EXPO_PUBLIC_API_URL=http://localhost:8000/api
```

- [ ] **Step 4: Rodar todas as verificações**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: PASS.

Run: `cd mobile-web; npx.cmd expo export --platform web --output-dir dist-test`

Expected: bundle web exportado sem erros de resolução ou sintaxe. Remover `dist-test` após a verificação, sem adicioná-lo ao Git.

- [ ] **Step 5: Commit**

```bash
git add mobile-web/README.md mobile-web/.env.example mobile-web/scripts/check-structure.mjs
git commit -m "docs: explain mobile feature architecture"
```

