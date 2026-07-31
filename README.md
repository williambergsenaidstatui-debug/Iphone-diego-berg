# DLW — Loja de iPhones

Projeto composto por um backend Laravel, um painel Blade e um aplicativo React Native/Expo para a loja DLW.

## Aplicativo

O aplicativo fica em `mobile-web/` e oferece início com identidade DLW, catálogo pesquisável, detalhes de produto, favoritos e carrinho persistentes. As rotas de autenticação, pedidos e checkout estão preparadas para integração futura.

### Executar

```powershell
cd mobile-web
npm.cmd install
npm.cmd start
```

### Testar e exportar

```powershell
npm.cmd test
npm.cmd run test:structure
npx.cmd expo export --platform web
```

## Laravel

Na raiz:

```powershell
composer install
npm.cmd install
php artisan serve
```

A integração do catálogo, autenticação, estoque e pagamentos com o Laravel permanece como etapa futura.
