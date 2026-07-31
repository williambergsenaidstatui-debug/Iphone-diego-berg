# Migração DLW para React Native

## Objetivo

Transformar o aplicativo Expo existente em uma loja de iPhones DLW, removendo todas as áreas, textos e elementos visuais de petshop. As páginas HTML do `package.zip` serão usadas como referência de conteúdo, identidade e comportamento, mas a implementação será nativa em React Native e compatível com Android, iOS e web.

## Escopo

- Identidade DLW em grafite, branco quente e dourado.
- Navegação inferior com Início, Catálogo, Favoritos, Carrinho e Perfil.
- Início com apresentação da marca, hero do iPhone, diferenciais e produtos em destaque.
- Catálogo pesquisável e filtrável.
- Detalhes do produto com seleção de armazenamento, cor, condição e quantidade.
- Favoritos e carrinho persistentes no dispositivo.
- Checkout, pedidos, autenticação e perfil adaptados para comércio de iPhones.
- Dados locais iniciais com formato compatível com uma futura API Laravel.
- Remoção de serviços, agendamentos, ícones de patas e conteúdo de petshop.

## Arquitetura

O Expo Router continuará responsável pelas rotas. Os arquivos em `mobile-web/app` serão adaptadores pequenos que exportam telas de `mobile-web/src/features`. A lógica será dividida por funcionalidade:

- `home`: landing mobile e produtos em destaque.
- `products`: catálogo, filtros e detalhes.
- `favorites`: itens favoritos.
- `cart`: linhas, quantidades e subtotal.
- `checkout`: endereço, pagamento e confirmação.
- `orders`: lista e detalhes de pedidos.
- `auth`: login e cadastro.
- `profile`: dados e atalhos do cliente.

Componentes, tema, catálogo local e persistência compartilhada ficarão em `src/shared`. As telas consumirão interfaces de estado, evitando acoplamento direto ao armazenamento ou à API.

## Navegação

As abas visíveis serão:

1. Início
2. Catálogo
3. Favoritos
4. Carrinho
5. Perfil

Detalhes do produto, autenticação, checkout e pedidos ficarão fora da barra de abas e serão abertos por navegação empilhada. Rotas antigas de serviços e agendamentos serão removidas.

## Modelo de produto

Cada iPhone terá identificador, nome, família, descrição, preço, preço anterior opcional, condição, armazenamentos, cores, imagens, badges, estoque e destaque. A seleção do usuário produzirá uma variante composta por produto, armazenamento, cor, condição e quantidade.

## Estado e persistência

O catálogo começará local para garantir que o aplicativo funcione sem backend. Carrinho e favoritos usarão persistência local com validação e recuperação segura de dados inválidos. Serviços isolados permitirão substituir o catálogo local por respostas Laravel posteriormente.

## Experiência visual

O visual seguirá a referência DLW do ZIP: fundo quase preto, painéis minerais, texto branco quente, detalhes dourados, tipografia forte, imagens amplas e movimento discreto. Os layouts respeitarão áreas seguras, tamanhos de toque e larguras de celular, tablet e web.

## Estados e erros

- Catálogo vazio terá ação para limpar filtros.
- Imagens com falha terão fallback local.
- Produtos indisponíveis não poderão ser adicionados ao carrinho.
- Carrinho e favoritos vazios terão chamadas claras para o catálogo.
- Falhas futuras da API serão apresentadas sem apagar dados locais válidos.

## Verificação

- Testes de catálogo, filtros, carrinho e persistência.
- Teste estrutural das rotas Expo.
- Exportação Expo Web.
- Revisão de navegação, estados vazios e ausência de conteúdo de petshop.
- Verificação de layouts em tamanhos de celular e web.

## Fora do escopo imediato

Pagamento real, cálculo de frete, sincronização de estoque, painel administrativo e autenticação real no backend não serão implementados nesta migração. As telas e interfaces permanecerão preparadas para essas integrações.
