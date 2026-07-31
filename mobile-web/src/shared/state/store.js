export const initialStoreState = {
  cart: [],
  favoriteIds: [],
};

const clampQuantity = (value) => Math.min(10, Math.max(1, Number(value) || 1));
const lineKey = (item) =>
  `${item.productId}:${item.storage}:${item.color}:${item.condition}`;

export function storeReducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return {
        cart: Array.isArray(action.payload?.cart) ? action.payload.cart : [],
        favoriteIds: Array.isArray(action.payload?.favoriteIds)
          ? action.payload.favoriteIds
          : [],
      };
    case 'TOGGLE_FAVORITE': {
      const exists = state.favoriteIds.includes(action.productId);
      return {
        ...state,
        favoriteIds: exists
          ? state.favoriteIds.filter((id) => id !== action.productId)
          : [...state.favoriteIds, action.productId],
      };
    }
    case 'ADD_TO_CART': {
      const key = lineKey(action.item);
      const quantity = clampQuantity(action.quantity);
      const existing = state.cart.find((item) => item.key === key);
      return {
        ...state,
        cart: existing
          ? state.cart.map((item) =>
              item.key === key
                ? { ...item, quantity: clampQuantity(item.quantity + quantity) }
                : item,
            )
          : [...state.cart, { ...action.item, key, quantity }],
      };
    }
    case 'SET_QUANTITY':
      return {
        ...state,
        cart: state.cart.map((item) =>
          item.key === action.key
            ? { ...item, quantity: clampQuantity(action.quantity) }
            : item,
        ),
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter((item) => item.key !== action.key),
      };
    case 'CLEAR_CART':
      return { ...state, cart: [] };
    default:
      return state;
  }
}

export const cartCount = (state) =>
  state.cart.reduce((total, item) => total + item.quantity, 0);

export const cartSubtotal = (state) =>
  state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
