# DLW iPhone Store

Aplicativo da loja DLW desenvolvido com React Native, Expo e Expo Router. Funciona em Android, iOS e web.

## Executar

```powershell
npm.cmd install
npm.cmd start
```

Use `w` para web, `a` para Android ou leia o QR Code com o Expo Go.

## Estrutura

- `app/`: rotas do Expo Router.
- `src/features/`: telas separadas por funcionalidade.
- `src/shared/data/`: catálogo local de iPhones.
- `src/shared/state/`: carrinho e favoritos persistentes.
- `src/shared/components/`: componentes visuais DLW.
- `assets/`: imagens do aplicativo.

## Verificação

```powershell
npm.cmd test
npm.cmd run test:structure
npx.cmd expo export --platform web
```

O catálogo local foi estruturado para ser substituído futuramente pela API Laravel.
