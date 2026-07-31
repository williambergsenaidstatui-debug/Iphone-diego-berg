import { ScreenMessage } from '../../../shared/components';

export default function LoginScreen() {
  return (
    <ScreenMessage
      pageLabel="Você está no Login"
      title="Entrar"
      description="Aqui você poderá montar o formulário de login e conectá-lo ao endpoint de autenticação do Laravel."
    />
  );
}
