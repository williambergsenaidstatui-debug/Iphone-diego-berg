import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useMemo, useReducer, useState } from 'react';
import { cartCount, cartSubtotal, initialStoreState, storeReducer } from './store';

const STORAGE_KEY = '@dlw/store-v1';
const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, dispatch] = useReducer(storeReducer, initialStoreState);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(STORAGE_KEY)
      .then((value) => {
        if (value) dispatch({ type: 'HYDRATE', payload: JSON.parse(value) });
      })
      .catch(() => {})
      .finally(() => setHydrated(true));
  }, []);

  useEffect(() => {
    if (hydrated) AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [hydrated, state]);

  const value = useMemo(() => ({
    state,
    dispatch,
    hydrated,
    count: cartCount(state),
    subtotal: cartSubtotal(state),
    isFavorite: (productId) => state.favoriteIds.includes(productId),
  }), [hydrated, state]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const value = useContext(StoreContext);
  if (!value) throw new Error('useStore precisa estar dentro de StoreProvider');
  return value;
}
