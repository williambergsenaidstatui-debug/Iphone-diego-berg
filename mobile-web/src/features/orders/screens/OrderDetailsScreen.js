import { useLocalSearchParams } from 'expo-router';

import { ScreenMessage } from '../../../shared/components';

export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams();

  return (
    <ScreenMessage
      pageLabel="Você está em Detalhes do pedido"
      title={`Pedido ${id}`}
      description="Exiba aqui os itens, valores e o histórico do pedido selecionado."
    />
  );
}
