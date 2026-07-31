import { useLocalSearchParams } from 'expo-router';

import { ScreenMessage } from '../../../shared/components';

export default function ProductDetailsScreen() {
  const { id } = useLocalSearchParams();

  return (
    <ScreenMessage
      pageLabel="Você está em Detalhes do produto"
      title={`Produto ${id}`}
      description="Esta é a tela de detalhes. Quando o endpoint estiver definido, consulte o produto pelo identificador recebido na rota."
    />
  );
}
