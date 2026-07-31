import { useLocalSearchParams } from 'expo-router';
import { ScreenMessage } from '../../../shared/components';
export default function OrderDetailsScreen() {
  const { id } = useLocalSearchParams();
  return <ScreenMessage pageLabel="DETALHES DO PEDIDO" title={`Pedido ${id}`} description="Itens, valores e andamento estarão disponíveis após a integração do pedido." />;
}
