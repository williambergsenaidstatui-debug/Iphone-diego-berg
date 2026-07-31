# Mobile Page Labels Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Exibir no topo de todas as telas uma frase que identifique a página atual sem remover o conteúdo existente.

**Architecture:** `ScreenMessage` receberá um rótulo opcional e concentrará o estilo compartilhado. Cada tela fornecerá seu texto; `ProductListScreen`, por possuir layout próprio, renderizará o mesmo padrão diretamente no cabeçalho.

**Tech Stack:** React 19, React Native 0.86, Expo Router e JavaScript.

## Global Constraints

- Manter títulos e descrições existentes.
- Não modificar navegação, serviços, API, estado ou Laravel.
- Usar frases em português no topo da tela.
- Cobrir todas as telas existentes em `mobile-web/src/features`.

---

### Task 1: Adicionar rótulos compartilhados às telas

**Files:**
- Modify: `mobile-web/scripts/check-structure.mjs`
- Modify: `mobile-web/src/shared/components/ScreenMessage.js`
- Modify: `mobile-web/src/features/auth/screens/LoginScreen.js`
- Modify: `mobile-web/src/features/auth/screens/RegisterScreen.js`
- Modify: `mobile-web/src/features/home/screens/HomeScreen.js`
- Modify: `mobile-web/src/features/products/screens/ProductDetailsScreen.js`
- Modify: `mobile-web/src/features/pet-services/screens/ServiceListScreen.js`
- Modify: `mobile-web/src/features/pet-services/screens/ServiceDetailsScreen.js`
- Modify: `mobile-web/src/features/appointments/screens/AppointmentListScreen.js`
- Modify: `mobile-web/src/features/cart/screens/CartScreen.js`
- Modify: `mobile-web/src/features/checkout/screens/AddressScreen.js`
- Modify: `mobile-web/src/features/checkout/screens/PaymentScreen.js`
- Modify: `mobile-web/src/features/checkout/screens/ConfirmationScreen.js`
- Modify: `mobile-web/src/features/orders/screens/OrderListScreen.js`
- Modify: `mobile-web/src/features/orders/screens/OrderDetailsScreen.js`
- Modify: `mobile-web/src/features/profile/screens/ProfileScreen.js`

**Interfaces:**
- Consumes: `ScreenMessage({ title, description, children })`.
- Produces: `ScreenMessage({ pageLabel, title, description, children })`.

- [ ] **Step 1: Escrever o teste estrutural que falha**

Adicionar ao teste uma tabela de arquivo e texto esperado:

```js
const expectedPageLabels = new Map([
  ['../src/features/home/screens/HomeScreen.js', 'Você está na Home'],
  ['../src/features/auth/screens/LoginScreen.js', 'Você está no Login'],
  ['../src/features/cart/screens/CartScreen.js', 'Você está no Carrinho'],
]);

for (const [file, label] of expectedPageLabels) {
  const source = await readFile(new URL(file, import.meta.url), 'utf8');
  assert.ok(source.includes(label), `${file} sem o rótulo: ${label}`);
}
```

Completar o mapa com todas as telas listadas em **Files**, exceto `ScreenMessage.js` e o teste.

- [ ] **Step 2: Executar o teste para confirmar a falha**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: FAIL informando que `HomeScreen.js` não contém `Você está na Home`.

- [ ] **Step 3: Implementar a propriedade compartilhada**

Alterar a assinatura:

```js
export function ScreenMessage({ pageLabel, title, description, children })
```

Antes do título, renderizar condicionalmente:

```jsx
{pageLabel ? <Text style={styles.pageLabel}>{pageLabel}</Text> : null}
```

Adicionar estilo com a cor primária, tamanho `14`, peso `600` e margem inferior `8`.

- [ ] **Step 4: Informar o rótulo em cada tela**

Cada uso deve seguir:

```jsx
<ScreenMessage
  pageLabel="Você está na Home"
  title="Petshop"
  description="..."
/>
```

Usar os nomes exatos definidos no teste para login, cadastro, home, detalhes de produto, serviços, detalhes de serviço, agendamentos, carrinho, endereço, pagamento, confirmação, pedidos, detalhes do pedido e perfil.

- [ ] **Step 5: Executar o teste**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: ainda falha apenas por `ProductListScreen.js`, que será coberto na tarefa seguinte.

### Task 2: Adicionar rótulo ao catálogo e validar

**Files:**
- Modify: `mobile-web/src/features/products/screens/ProductListScreen.js`
- Modify: `mobile-web/scripts/check-structure.mjs`

**Interfaces:**
- Consumes: cabeçalho atual `Produtos disponíveis`.
- Produces: rótulo `Você está em Produtos` acima do cabeçalho.

- [ ] **Step 1: Confirmar a falha específica do catálogo**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: FAIL informando que `ProductListScreen.js` não contém `Você está em Produtos`.

- [ ] **Step 2: Adicionar o rótulo ao cabeçalho**

Trocar `ListHeaderComponent` por um container:

```jsx
<View>
  <Text style={styles.pageLabel}>Você está em Produtos</Text>
  <Text style={styles.heading}>Produtos disponíveis</Text>
</View>
```

Adicionar ao catálogo o mesmo estilo visual usado por `ScreenMessage`.

- [ ] **Step 3: Executar teste e exportação web**

Run: `cd mobile-web; npm.cmd run test:structure`

Expected: PASS.

Run: `cd mobile-web; npx.cmd expo export --platform web --output-dir dist-test`

Expected: bundle web gerado sem erros. Remover `dist-test` após a validação.

- [ ] **Step 4: Commit**

```bash
git add mobile-web/scripts/check-structure.mjs mobile-web/src/shared/components/ScreenMessage.js mobile-web/src/features
git commit -m "feat: identify mobile screens"
```

