# DLW React Native Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the petshop Expo application with a polished DLW iPhone storefront based on the supplied HTML reference.

**Architecture:** Keep Expo Router route files thin and place screen behavior inside feature folders. Centralize visual tokens, product records, cart/favorite state, and reusable components under `src/shared`, with local data interfaces shaped for later Laravel API replacement.

**Tech Stack:** Expo SDK 54, Expo Router 6, React 19, React Native 0.81, JavaScript, Node test runner.

## Global Constraints

- Run on Android, iOS, and Expo Web.
- Remove all petshop services, appointments, paw icons, labels, and routes.
- Use graphite, warm-white, and champagne DLW visual tokens.
- Keep bottom tabs limited to Início, Catálogo, Favoritos, Carrinho, and Perfil.
- Cart and favorites must survive application reloads.
- Product data starts locally and remains replaceable by a Laravel API service.
- Do not add payment, shipping, inventory synchronization, or real authentication.

---

### Task 1: Store Domain and Reducer Tests

**Files:**
- Create: `mobile-web/src/shared/data/products.js`
- Create: `mobile-web/src/shared/state/store.js`
- Create: `mobile-web/tests/store.test.mjs`
- Modify: `mobile-web/package.json`

**Interfaces:**
- Produces: `PRODUCTS`, `getProductById(id)`, `filterProducts(filters)`, `formatCurrency(value)`.
- Produces: `initialStoreState`, `storeReducer(state, action)`, `cartCount(state)`, `cartSubtotal(state)`.

- [ ] **Step 1: Write failing Node tests**

Test combined search/family filtering, favorite toggling, equal-variant cart merging, quantity updates, removal, count, and subtotal.

- [ ] **Step 2: Run test to verify it fails**

Run: `npm.cmd --prefix mobile-web test`
Expected: FAIL because store modules do not exist.

- [ ] **Step 3: Implement normalized iPhone records and pure store reducer**

Use stable product IDs and cart line keys composed from product, storage, color, and condition. Clamp cart quantities to `1..10`.

- [ ] **Step 4: Run tests**

Run: `npm.cmd --prefix mobile-web test`
Expected: PASS.

### Task 2: Theme, Persistence, and Shared UI

**Files:**
- Create: `mobile-web/src/shared/constants/theme.js`
- Create: `mobile-web/src/shared/state/StoreProvider.js`
- Create: `mobile-web/src/shared/components/DlwLogo.js`
- Create: `mobile-web/src/shared/components/ProductCard.js`
- Create: `mobile-web/src/shared/components/EmptyState.js`
- Modify: `mobile-web/src/shared/components/index.js`
- Modify: `mobile-web/app/_layout.js`

**Interfaces:**
- Produces: `StoreProvider`, `useStore()`, `ProductCard`, `DlwLogo`, and `EmptyState`.
- Consumes: reducer interfaces from Task 1.

- [ ] **Step 1: Add structural assertions for provider and shared components**

Extend `scripts/check-structure.mjs` to require the provider and shared DLW components.

- [ ] **Step 2: Run structural test and verify failure**

Run: `npm.cmd --prefix mobile-web run test:structure`
Expected: FAIL for missing files.

- [ ] **Step 3: Implement provider and shared components**

Persist cart and favorite IDs with a platform-safe storage adapter, falling back to memory when browser storage is unavailable.

- [ ] **Step 4: Wrap the root router and run tests**

Run: `npm.cmd --prefix mobile-web run test:structure`
Expected: PASS.

### Task 3: DLW Navigation and Home

**Files:**
- Modify: `mobile-web/app/(tabs)/_layout.js`
- Modify: `mobile-web/src/shared/components/navbar.js`
- Modify: `mobile-web/src/features/home/screens/HomeScreen.js`
- Copy: `mobile-web/assets/hero-iphone.webp`

**Interfaces:**
- Consumes: `PRODUCTS`, `ProductCard`, `DlwLogo`, `useStore()`.
- Produces: five-tab DLW navigation and cinematic home screen.

- [ ] **Step 1: Add structural checks excluding petshop routes**

Require five storefront tabs and reject `servicos`, `agendamentos`, and paw assets.

- [ ] **Step 2: Run structural test and verify failure**

Run: `npm.cmd --prefix mobile-web run test:structure`
Expected: FAIL while old routes remain.

- [ ] **Step 3: Build tab bar and home screen**

Use safe areas, responsive widths, hero artwork, trust highlights, featured products, and catalog navigation.

- [ ] **Step 4: Remove petshop tab routes and verify**

Delete service and appointment routes/features after all imports are removed.

### Task 4: Catalog, Product Details, Favorites, and Cart

**Files:**
- Modify: `mobile-web/src/features/products/screens/ProductListScreen.js`
- Modify: `mobile-web/src/features/products/screens/ProductDetailsScreen.js`
- Modify: `mobile-web/src/features/favoritos/screens/favoritosScreen.js`
- Modify: `mobile-web/src/features/cart/screens/CartScreen.js`
- Modify: `mobile-web/src/features/products/hooks/useProducts.js`
- Modify: `mobile-web/src/features/products/services/productService.js`

**Interfaces:**
- Consumes: catalog queries and `useStore()`.
- Produces: searchable/filterable catalog, configurable product, favorites, and cart.

- [ ] **Step 1: Add source-contract assertions**

Require search, filters, variant selection, favorite actions, cart quantity actions, and empty states.

- [ ] **Step 2: Run tests and verify failure**

Run: `npm.cmd --prefix mobile-web run test:structure`
Expected: FAIL against placeholder screens.

- [ ] **Step 3: Implement catalog and product detail**

Provide family chips, search field, responsive grid, storage/color/condition selectors, quantity, stock validation, and add-to-cart.

- [ ] **Step 4: Implement favorites and cart**

Render live state, empty recovery actions, quantity controls, removal, subtotal, and checkout navigation.

- [ ] **Step 5: Run unit and structural tests**

Run: `npm.cmd --prefix mobile-web test`
Run: `npm.cmd --prefix mobile-web run test:structure`
Expected: PASS.

### Task 5: Remaining Commerce Screens and Cleanup

**Files:**
- Modify: `mobile-web/src/features/auth/screens/LoginScreen.js`
- Modify: `mobile-web/src/features/auth/screens/RegisterScreen.js`
- Modify: `mobile-web/src/features/checkout/screens/AddressScreen.js`
- Modify: `mobile-web/src/features/checkout/screens/PaymentScreen.js`
- Modify: `mobile-web/src/features/checkout/screens/ConfirmationScreen.js`
- Modify: `mobile-web/src/features/orders/screens/OrderListScreen.js`
- Modify: `mobile-web/src/features/orders/screens/OrderDetailsScreen.js`
- Modify: `mobile-web/src/features/profile/screens/ProfileScreen.js`
- Modify: `mobile-web/README.md`
- Modify: `README.md`

**Interfaces:**
- Consumes: DLW theme and reusable components.
- Produces: consistent supporting commerce journey and updated documentation.

- [ ] **Step 1: Replace remaining petshop copy and placeholder visuals**

Adapt authentication, checkout, orders, and profile to the DLW storefront without claiming real backend completion.

- [ ] **Step 2: Remove unused petshop files and references**

Delete `pet-services`, `appointments`, `servico` routes, and the paw icon.

- [ ] **Step 3: Scan for forbidden terms**

Run: `rg -ni "petshop|pet shop|banho|tosa|agendamento|pata|paw" mobile-web README.md`
Expected: no storefront-source matches.

### Task 6: Full Verification

**Files:**
- Modify only files implicated by verification failures.

**Interfaces:**
- Consumes: complete migrated application.
- Produces: verified Expo storefront.

- [ ] **Step 1: Run all tests**

Run: `npm.cmd --prefix mobile-web test`
Run: `npm.cmd --prefix mobile-web run test:structure`
Expected: PASS.

- [ ] **Step 2: Export Expo Web**

Run: `npx.cmd --prefix mobile-web expo export --platform web`
Expected: export completes without route or bundle errors.

- [ ] **Step 3: Inspect Git diff**

Run: `git diff --check`
Expected: no whitespace errors.

- [ ] **Step 4: Commit the migration**

Commit the verified React Native migration with a descriptive message.
