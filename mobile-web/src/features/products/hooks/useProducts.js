import { useState } from 'react';

export function useProducts() {
  const [search, setSearch] = useState('');
  const [family, setFamily] = useState('');
  return { search, setSearch, family, setFamily };
}
