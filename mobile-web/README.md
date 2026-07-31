# Petshop Mobile/Web

Frontend do petshop desenvolvido com React Native, Expo e Expo Router. O projeto funciona em Android, iOS e web e consome a API Laravel que fica na raiz do repositório.

## Instalação

### Pré-requisitos

- Node.js `~24.18.0`
- npm
- Expo Go no celular, caso queira testar em um dispositivo físico

No PowerShell, entre na pasta do aplicativo e instale as dependências:

```powershell
cd mobile-web
npm.cmd install
```

Use `npm.cmd` no Windows caso a política do PowerShell bloqueie o arquivo `npm.ps1`.

### Executar o aplicativo

```powershell
npm.cmd start
```

No terminal do Expo:

- pressione `w` para abrir no navegador;
- pressione `a` para abrir no Android;
- leia o QR Code com o Expo Go para abrir em um celular.

Também é possível iniciar uma plataforma diretamente:

```powershell
npm.cmd run web
npm.cmd run android
```

## Estrutura do projeto

```text
mobile-web/
├── app/                    # Rotas reconhecidas pelo Expo Router
│   ├── _layout.js          # Navegação principal
│   ├── (auth)/             # Login e cadastro
│   ├── (tabs)/             # Abas do menu inferior
│   ├── produto/[id].js     # Rota de detalhe de produto
│   └── pedidos/[id].js     # Rota de detalhe de pedido
├── src/
│   ├── features/           # Código separado por funcionalidade
│   │   ├── auth/
│   │   ├── products/
│   │   ├── pet-services/
│   │   ├── appointments/
│   │   ├── cart/
│   │   ├── checkout/
│   │   ├── orders/
│   │   └── profile/
│   └── shared/             # Código usado por várias funcionalidades
│       ├── components/
│       ├── constants/
│       └── services/
├── assets/                 # Imagens, fontes e ícones
├── app.json
└── package.json
```

### Onde criar cada arquivo

Use estas regras:

- É uma rota ou tela acessada por URL? Crie o adaptador em `app/`.
- É uma tela completa de uma funcionalidade? Crie em `src/features/<nome>/screens/`.
- É um componente usado somente naquela funcionalidade? Crie em `src/features/<nome>/components/`.
- É uma chamada ao backend daquela funcionalidade? Crie em `src/features/<nome>/services/`.
- É lógica React reutilizável naquela funcionalidade? Crie em `src/features/<nome>/hooks/`.
- É utilizado por duas ou mais funcionalidades? Crie em `src/shared/`.
- É imagem, fonte ou ícone? Coloque em `assets/`.

Não coloque regras de negócio diretamente nos arquivos de `app/`. Esses arquivos devem ser pequenos e apenas apontar para a tela real:

```js
// app/(tabs)/produtos.js
export { ProductListScreen as default } from '../../src/features/products';
```

## Como criar uma funcionalidade

Imagine que você queira adicionar uma área de favoritos.

### 1. Crie a pasta da funcionalidade

```text
src/features/favorites/
├── screens/
│   └── FavoriteListScreen.js
├── components/
│   └── FavoriteCard.js
├── hooks/
│   └── useFavorites.js
├── services/
│   └── favoriteService.js
└── index.js
```

Crie apenas as subpastas que realmente forem necessárias.

### 2. Exporte a tela pública

```js
// src/features/favorites/index.js
export { default as FavoriteListScreen } from './screens/FavoriteListScreen';
```

### 3. Crie a rota

```js
// app/favoritos/index.js
export { FavoriteListScreen as default } from '../../src/features/favorites';
```

O Expo Router transforma a estrutura de arquivos em navegação. Alguns exemplos:

| Arquivo | Rota |
|---|---|
| `app/index.js` | `/` |
| `app/(auth)/login.js` | `/login` |
| `app/produto/[id].js` | `/produto/10` |
| `app/pedidos/[id].js` | `/pedidos/25` |

Pastas entre parênteses, como `(auth)` e `(tabs)`, organizam a navegação, mas não aparecem no endereço.

## Fluxo dos dados

Cada parte possui uma responsabilidade:

```text
Rota → Tela → Hook → Service da funcionalidade
     → API compartilhada → Backend Laravel
```

No catálogo de produtos, o fluxo atual é:

```text
app/(tabs)/produtos.js
    → ProductListScreen.js
    → useProducts.js
    → productService.js
    → src/shared/services/api.js
    → GET /api/produtos
```

- A rota escolhe a tela.
- A tela renderiza a interface.
- O hook controla dados, carregamento e erros.
- O service realiza a operação da API.
- O cliente compartilhado configura a URL e os cabeçalhos.

## Conexão com o Laravel

Copie o arquivo de exemplo:

```powershell
Copy-Item .env.example .env
```

O arquivo contém:

```dotenv
EXPO_PUBLIC_API_URL=http://localhost:8000/api
```

Inicie o Laravel em outro terminal, na raiz do repositório:

```powershell
.\php84.bat artisan serve
```

Escolha a URL conforme o ambiente:

- navegador no mesmo computador: `http://localhost:8000/api`;
- emulador Android padrão: normalmente `http://10.0.2.2:8000/api`;
- celular físico: use o IP local do computador, por exemplo `http://192.168.1.10:8000/api`.

Para um celular físico acessar o Laravel, os dois dispositivos precisam estar na mesma rede e o servidor precisa aceitar conexões externas. Reinicie o Expo após alterar `.env`.

## Verificação da estrutura

Execute:

```powershell
npm.cmd run test:structure
```

Esse teste confirma a configuração do Expo Router, a existência das rotas, as funcionalidades principais e as seções obrigatórias deste README.
