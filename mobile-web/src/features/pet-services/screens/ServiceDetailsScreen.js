import { useLocalSearchParams } from 'expo-router';

import { ScreenMessage } from '../../../shared/components';

export default function ServiceDetailsScreen() {
  const { id } = useLocalSearchParams();

  return (
    <ScreenMessage
      pageLabel="Você está em Detalhes do serviço"
      title={`Serviço ${id}`}
      description="Esta tela exibirá os detalhes do serviço e poderá iniciar um agendamento."
    />
  );
}
