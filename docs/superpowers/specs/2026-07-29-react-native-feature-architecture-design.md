# Arquitetura do aplicativo React Native por funcionalidade

## Objetivo

Organizar o frontend React Native do petshop para suportar autenticação, catálogo de produtos, serviços, agendamentos, carrinho, checkout, pedidos e perfil. O aplicativo usará Expo Router, JavaScript e uma estrutura orientada a funcionalidades.

## Decisões

- Usar Expo Router para navegação baseada em arquivos.
- Manter as rotas em `mobile-web/app`.
- Manter a implementação de cada área em `mobile-web/src/features`.
- Usar JavaScript (`.js`), sem TypeScript nesta etapa.
- Usar somente estado e Context do React inicialmente, sem Redux.
- Compartilhar apenas componentes e utilitários realmente usados por mais de uma funcionalidade.
- Chamar a funcionalidade de banho, tosa e similares de `pet-services`, evitando confusão com pastas técnicas `services`.

## Estrutura

```text
mobile-web/
├── app/
│   ├── _layout.js
│   ├── index.js
│   ├── (auth)/
│   │   ├── _layout.js
│   │   ├── login.js
│   │   └── cadastro.js
│   ├── (tabs)/
│   │   ├── _layout.js
│   │   ├── inicio.js
│   │   ├── produtos.js
│   │   ├── servicos.js
│   │   ├── carrinho.js
│   │   └── perfil.js
│   ├── produto/[id].js
│   ├── servico/[id].js
│   ├── agendamentos/index.js
│   ├── pedidos/
│   │   ├── index.js
│   │   └── [id].js
│   └── checkout/
│       ├── endereco.js
│       ├── pagamento.js
│       └── confirmacao.js
├── src/
│   ├── features/
│   │   ├── auth/
│   │   ├── products/
│   │   ├── pet-services/
│   │   ├── appointments/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   └── profile/
│   └── shared/
│       ├── components/
│       ├── services/
│       ├── constants/
│       └── utils/
└── assets/
    ├── images/
    ├── icons/
    └── fonts/
```

Cada funcionalidade poderá conter:

```text
feature/
├── screens/
├── components/
├── hooks/
├── services/
└── index.js
```

Pastas sem conteúdo inicial não serão criadas apenas por antecipação. Elas serão adicionadas quando a funcionalidade precisar delas.

## Responsabilidades

- `app`: declara rotas e layouts; seus arquivos apenas encaminham para telas das funcionalidades.
- `screens`: combina componentes e apresenta a interface completa de uma rota.
- `components`: contém elementos visuais específicos da funcionalidade.
- `hooks`: controla estado, carregamento, erros e ações reutilizáveis.
- `services`: representa operações da API de uma funcionalidade.
- `shared/services/api.js`: configura a URL base e os cabeçalhos das requisições ao Laravel.
- `shared/components`: contém somente elementos visuais usados em duas ou mais funcionalidades.
- `shared/constants`: contém configurações e tokens visuais comuns.
- `shared/utils`: contém funções puras e genéricas.

## Fluxo de dados

```text
Rota → Tela → Hook → Service da funcionalidade
     → API compartilhada → Backend Laravel
```

Por exemplo, a rota de produtos carrega `ProductListScreen`. A tela usa `useProducts`, que chama `productService`. O serviço utiliza a instância compartilhada da API para consultar `GET /api/produtos`.

## Autenticação e estado compartilhado

O estado do usuário será fornecido pelo contexto de autenticação da própria funcionalidade `auth`. O carrinho terá seu próprio contexto dentro de `cart`. Os providers serão conectados no layout raiz do Expo Router quando essas funcionalidades forem implementadas.

Tokens de autenticação não serão armazenados em texto puro. A estratégia de armazenamento seguro será definida quando a autenticação for implementada, considerando Android, iOS e web.

## Erros e carregamento

Hooks expõem `data`, `loading` e `error`. Telas decidem como apresentar esses estados usando componentes compartilhados de carregamento e erro. Services transformam falhas de transporte em erros compreensíveis, mas não exibem interface.

## Configuração da API

A URL do backend ficará centralizada em configuração compartilhada, sem ser repetida nas telas. Em dispositivo físico, a configuração deverá usar o endereço IP da máquina que executa o Laravel; `localhost` será adequado apenas quando o cliente e o backend estiverem no mesmo ambiente.

## Testes e limites da primeira etapa

A primeira etapa cria a base navegável e exemplos mínimos, sem inventar contratos de autenticação, pagamento ou agendamento ainda não definidos no Laravel. A verificação inicial deve confirmar:

- inicialização do Expo;
- resolução das rotas principais;
- navegação entre abas;
- importações sem ciclos ou arquivos ausentes;
- execução em web e, quando disponível, Android.

Testes de componentes, hooks e services serão adicionados junto às regras reais de cada funcionalidade.
