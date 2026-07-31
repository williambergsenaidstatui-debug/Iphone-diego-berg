# Petshop Laravel + React Native

Projeto de petshop composto por três interfaces que compartilham o mesmo backend:

- backend e API desenvolvidos com Laravel;
- painel web desenvolvido com Blade, Tailwind CSS e Vite;
- aplicativo Android, iOS e web desenvolvido com React Native, Expo e Expo Router.

O Laravel fica na raiz do repositório. O aplicativo React Native fica isolado em `mobile-web`.

## Tecnologias

### Backend e painel web

- PHP 8.3+
- Laravel 13
- Laravel Sanctum
- Blade
- Tailwind CSS
- DaisyUI
- Flowbite
- Alpine.js
- AOS
- GSAP
- Vite

### Aplicativo

- Node.js `~24.18.0`
- Expo SDK 57
- Expo Router
- React 19
- React Native 0.86
- Axios

## Estrutura do projeto

```text
petshop-backend-react-native/
├── app/                         # Controllers, models e regras do Laravel
├── config/                      # Configurações do Laravel
├── database/                    # Migrations, factories e seeders
├── public/                      # Arquivos públicos do painel web
├── resources/
│   ├── css/                     # Estilos do painel
│   ├── js/                      # JavaScript do painel
│   └── views/                   # Telas Blade
├── routes/
│   ├── api.php                  # Endpoints consumidos pelo aplicativo
│   └── web.php                  # Rotas das páginas Blade
├── tests/                       # Base para testes do Laravel
└── mobile-web/
    ├── app/                     # Rotas do Expo Router
    ├── src/
    │   ├── features/            # Código separado por funcionalidade
    │   └── shared/              # Componentes e serviços compartilhados
    └── assets/                  # Imagens, fontes e ícones do aplicativo
```

### Por que existem duas pastas `app`?

Elas pertencem a partes diferentes do projeto:

```text
app/                 → código PHP do Laravel
mobile-web/app/      → rotas do Expo Router
```

As telas reais do aplicativo ficam em:

```text
mobile-web/src/features/
```

Por exemplo, a tela inicial está em:

```text
mobile-web/src/features/home/screens/HomeScreen.js
```

## Pré-requisitos

Instale:

- PHP 8.3 ou superior;
- Composer;
- Node.js compatível com a versão indicada no `package.json`;
- npm;
- Expo Go no celular, caso queira testar em um dispositivo físico.

## Instalação do Laravel

Na raiz do projeto:

```powershell
composer install
npm.cmd install
Copy-Item .env.example .env
php artisan key:generate
```

O `.env.example` usa SQLite. Se o arquivo do banco ainda não existir:

```powershell
New-Item database/database.sqlite -ItemType File
php artisan migrate
```

Para usar MySQL, altere o `.env`:

```dotenv
DB_CONNECTION=mysql
DB_HOST=127.0.0.1
DB_PORT=3306
DB_DATABASE=petshop
DB_USERNAME=root
DB_PASSWORD=
```

Depois execute:

```powershell
php artisan migrate
```

O arquivo `.env` contém dados locais e não deve ser enviado para o Git.

## Executar o Laravel e o painel web

Você pode iniciar os serviços de desenvolvimento definidos pelo Laravel:

```powershell
composer run dev
```

Esse comando inicia:

- servidor Laravel;
- worker da fila;
- visualização dos logs;
- Vite.

Para iniciar apenas o Laravel:

```powershell
php artisan serve
```

O backend estará disponível normalmente em:

```text
http://127.0.0.1:8000
```

Para executar o Vite separadamente:

```powershell
npm.cmd run dev
```

## Instalação do aplicativo React Native

Em outro terminal:

```powershell
cd mobile-web
npm.cmd install
Copy-Item .env.example .env
```

O arquivo `mobile-web/.env` configura o endereço da API:

```dotenv
EXPO_PUBLIC_API_URL=http://localhost:8000/api
```

## Executar o aplicativo

Dentro de `mobile-web`:

```powershell
npm.cmd start
```

No terminal do Expo:

- pressione `w` para abrir no navegador;
- pressione `a` para abrir no Android;
- leia o QR Code com o Expo Go para abrir no celular.

Também é possível executar diretamente:

```powershell
npm.cmd run web
npm.cmd run android
```

Se o PowerShell bloquear `npm.ps1`, use sempre `npm.cmd`.

## Conectar o aplicativo ao Laravel

A URL depende de onde o aplicativo está sendo executado:

| Ambiente | `EXPO_PUBLIC_API_URL` |
|---|---|
| Navegador no computador | `http://localhost:8000/api` |
| Emulador Android padrão | `http://10.0.2.2:8000/api` |
| Celular físico | `http://IP_DO_COMPUTADOR:8000/api` |

Exemplo para celular físico:

```dotenv
EXPO_PUBLIC_API_URL=http://192.168.1.10:8000/api
```

O computador e o celular precisam estar na mesma rede. Para permitir acesso externo ao Laravel:

```powershell
php artisan serve --host=0.0.0.0 --port=8000
```

Depois de alterar `mobile-web/.env`, reinicie o Expo:

```powershell
npm.cmd start -- --clear
```

## Organização do aplicativo

O aplicativo é organizado por funcionalidade:

```text
mobile-web/src/features/
├── appointments/       # Agendamentos
├── auth/               # Login e cadastro
├── cart/               # Carrinho
├── checkout/           # Endereço, pagamento e confirmação
├── home/               # Tela inicial
├── orders/             # Pedidos
├── pet-services/       # Banho, tosa e outros serviços
├── products/           # Catálogo e detalhes dos produtos
└── profile/            # Perfil do cliente
```

Cada funcionalidade pode conter:

```text
feature/
├── screens/            # Telas completas
├── components/         # Componentes específicos
├── hooks/              # Estado e lógica React
├── services/           # Chamadas ao Laravel
└── index.js             # Exportações públicas
```

### Onde criar cada arquivo

- Rotas do aplicativo: `mobile-web/app/`.
- Telas: `mobile-web/src/features/<funcionalidade>/screens/`.
- Componentes específicos: `mobile-web/src/features/<funcionalidade>/components/`.
- Chamadas à API: `mobile-web/src/features/<funcionalidade>/services/`.
- Hooks: `mobile-web/src/features/<funcionalidade>/hooks/`.
- Recursos usados por várias funcionalidades: `mobile-web/src/shared/`.
- Imagens, ícones e fontes: `mobile-web/assets/`.

Os arquivos em `mobile-web/app` devem ser pequenos. Eles conectam uma rota à tela real:

```js
// mobile-web/app/(tabs)/produtos.js
export { ProductListScreen as default } from '../../src/features/products';
```

## Fluxo entre o aplicativo e o Laravel

```text
Rota do Expo Router
    → Tela
    → Hook
    → Service da funcionalidade
    → Cliente Axios compartilhado
    → API Laravel
```

Exemplo do catálogo:

```text
app/(tabs)/produtos.js
    → ProductListScreen.js
    → useProducts.js
    → productService.js
    → shared/services/api.js
    → GET /api/produtos
```

## Rotas atuais

### API

| Método | Endpoint | Função |
|---|---|---|
| `GET` | `/api/produtos` | Listar produtos |
| `POST` | `/api/salvar_produto` | Cadastrar produto |
| `PUT` | `/api/alterar_produto/{id}` | Alterar produto |
| `DELETE` | `/api/deletar_produto/{id}` | Excluir produto |
| `POST` | `/api/usuarios` | Cadastrar usuário |
| `GET` | `/api/user` | Obter usuário autenticado com Sanctum |

### Painel web

| Rota | Função |
|---|---|
| `/` ou `/inicio` | Página inicial |
| `/administrador` | Login administrativo |
| `/dashboard` | Painel protegido |
| `/usuarios/cadastro` | Cadastro de usuário |
| `/login_usuario` | Login de usuário |

## Verificações

Validar a estrutura do aplicativo:

```powershell
npm.cmd --prefix mobile-web run test:structure
```

Gerar um bundle web do Expo:

```powershell
cd mobile-web
npx.cmd expo export --platform web
```

O Laravel já possui a infraestrutura Pest/PHPUnit, mas ainda não contém casos em `tests/Unit` ou `tests/Feature`. Quando eles forem adicionados, execute:

```powershell
composer test
```

## Problemas comuns

### Expo mostra uma versão antiga da tela

Encerre todos os servidores Expo antigos com `Ctrl + C` e reinicie:

```powershell
cd mobile-web
npm.cmd start -- --clear
```

No navegador, atualize com `Ctrl + Shift + R`.

### O celular não acessa `localhost`

No celular, `localhost` aponta para o próprio aparelho. Use o IP local do computador no `mobile-web/.env`.

### O Laravel não encontra `vendor/autoload.php`

Instale as dependências PHP:

```powershell
composer install
```

### O Expo tenta carregar `App.js`

Este projeto usa Expo Router e a entrada definida em `mobile-web/package.json` é:

```json
"main": "expo-router/entry"
```

Encerre processos antigos do Expo e reinicie com o cache limpo.
