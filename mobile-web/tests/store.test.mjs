import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PRODUCTS,
  filterProducts,
  formatCurrency,
} from '../src/shared/data/products.js';
import {
  initialStoreState,
  storeReducer,
  cartCount,
  cartSubtotal,
} from '../src/shared/state/store.js';

test('filtra iPhones por busca e família', () => {
  const result = filterProducts({ search: 'pro', family: 'Pro' });
  assert.ok(result.length > 0);
  assert.ok(result.every((product) => product.family === 'Pro'));
});

test('formata preço em reais', () => {
  assert.match(formatCurrency(7999), /7\.999/);
});

test('alterna favoritos sem duplicar IDs', () => {
  const productId = PRODUCTS[0].id;
  const favorite = storeReducer(initialStoreState, { type: 'TOGGLE_FAVORITE', productId });
  assert.deepEqual(favorite.favoriteIds, [productId]);
  assert.deepEqual(
    storeReducer(favorite, { type: 'TOGGLE_FAVORITE', productId }).favoriteIds,
    [],
  );
});

test('mescla variantes iguais e calcula totais', () => {
  const product = PRODUCTS[0];
  const item = {
    productId: product.id,
    name: product.name,
    price: product.price,
    storage: product.storage[0],
    color: product.colors[0].label,
    condition: product.condition,
    image: product.image,
  };
  let state = storeReducer(initialStoreState, { type: 'ADD_TO_CART', item, quantity: 1 });
  state = storeReducer(state, { type: 'ADD_TO_CART', item, quantity: 2 });
  assert.equal(cartCount(state), 3);
  assert.equal(cartSubtotal(state), product.price * 3);
  assert.equal(state.cart.length, 1);
});

test('atualiza e remove uma linha do carrinho', () => {
  const product = PRODUCTS[0];
  const item = {
    productId: product.id,
    name: product.name,
    price: product.price,
    storage: product.storage[0],
    color: product.colors[0].label,
    condition: product.condition,
  };
  let state = storeReducer(initialStoreState, { type: 'ADD_TO_CART', item, quantity: 1 });
  const key = state.cart[0].key;
  state = storeReducer(state, { type: 'SET_QUANTITY', key, quantity: 4 });
  assert.equal(state.cart[0].quantity, 4);
  state = storeReducer(state, { type: 'REMOVE_FROM_CART', key });
  assert.deepEqual(state.cart, []);
});
