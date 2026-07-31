# Identificação das telas do aplicativo

## Objetivo

Adicionar no topo de cada tela uma frase curta que informe ao usuário onde ele está, mantendo todo o conteúdo atual.

## Padrão visual

As telas exibirão um rótulo no formato `Você está em <página>` ou `Você está no/na <página>`, conforme a concordância em português.

Exemplos:

- `Você está na Home`
- `Você está em Produtos`
- `Você está no Carrinho`
- `Você está no Perfil`

O texto terá aparência secundária, acima do título principal, sem substituir títulos ou descrições existentes.

## Implementação

O componente compartilhado `ScreenMessage` receberá a propriedade opcional `pageLabel`. As telas baseadas nesse componente fornecerão seu próprio texto.

`ProductListScreen`, que possui layout próprio, exibirá o rótulo antes do título `Produtos disponíveis`. Estados de carregamento e erro continuarão funcionando sem mudanças.

## Escopo

A alteração cobre todas as telas existentes em `mobile-web/src/features`. Não modifica rotas, serviços, chamadas à API, estado, navegação nem contratos com o Laravel.

## Verificação

O teste estrutural verificará a presença do rótulo compartilhado e dos textos de cada tela. A exportação web confirmará que todas as importações e JSX continuam válidos.
