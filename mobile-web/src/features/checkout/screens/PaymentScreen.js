import { ScreenMessage } from '../../../shared/components';

export default function PaymentScreen() {
  return (
    <ScreenMessage
      pageLabel="Você está no Pagamento"
      title="Pagamento"
      description="Esta etapa será conectada ao meio de pagamento escolhido quando o contrato estiver definido."
    />
  );
}
