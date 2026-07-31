# Migração de segurança para Expo SDK 57

## Objetivo

Migrar o frontend `mobile-web` do Expo SDK 49 para o Expo SDK 57, eliminando as vulnerabilidades conhecidas da árvore npm e preservando o comportamento atual do aplicativo.

## Compatibilidade

- Suportar aparelhos lançados a partir de 2019.
- Aceitar os mínimos do Expo 57: Android 7 ou superior e iOS 16.4 ou superior.
- Manter suporte a Android, iOS e web.
- Usar o Node.js 24 já instalado, que supera o mínimo exigido pelo Expo 57.

## Abordagem

A migração será incremental, um SDK por vez, do 49 ao 57. Em cada etapa:

1. Atualizar o pacote `expo` para a próxima versão principal.
2. Alinhar React, React Native, React Native Web e módulos Expo com `expo install --fix`.
3. Executar `expo-doctor` e corrigir incompatibilidades antes da próxima etapa.

O projeto continuará no fluxo gerenciado do Expo. Não serão geradas nem adicionadas pastas nativas `android` ou `ios`.

## Alterações previstas

- Atualizar `package.json` e `package-lock.json`.
- Remover o campo obsoleto `sdkVersion` de `app.json`.
- Ajustar `babel.config.js`, `App.js` ou outras configurações somente se uma versão intermediária ou a validação final exigir.
- Preservar o layout, a consulta ao backend Laravel e o uso atual de `fetch`.
- Manter o Axios instalado, sem migrar chamadas existentes para Axios fora do escopo.

## Tratamento de falhas

Cada etapa será validada antes da seguinte. Se uma etapa falhar, a causa será diagnosticada e corrigida nessa versão, evitando acumular incompatibilidades. Atualizações forçadas e overrides transitivos não serão usados como substitutos para o alinhamento oficial de dependências.

## Validação

Ao final, serão executados:

- `npx expo-doctor`
- exportação ou build web não interativo
- `npm audit`
- inspeção das versões diretas instaladas

O resultado esperado é uma árvore compatível com Expo 57, build web funcional e zero vulnerabilidades conhecidas. Se o registro npm ainda reportar um alerta sem versão corrigida compatível, ele será documentado com sua origem e impacto.
