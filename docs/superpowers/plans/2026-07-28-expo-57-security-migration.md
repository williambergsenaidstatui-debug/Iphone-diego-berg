# Expo 57 Security Migration Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Migrar `mobile-web` do Expo SDK 49 ao SDK 57 e eliminar as vulnerabilidades conhecidas sem alterar o comportamento do aplicativo.

**Architecture:** O projeto continuará gerenciado pelo Expo, sem diretórios nativos. A árvore de dependências será alinhada um SDK por vez com as ferramentas oficiais do Expo; cada grupo terá diagnóstico antes de avançar, e a configuração obsoleta será removida ao final.

**Tech Stack:** Expo SDK 49–57, React, React Native, React Native Web, npm, Expo Doctor, Metro.

## Global Constraints

- Suportar aparelhos lançados a partir de 2019.
- Aceitar os mínimos do Expo 57: Android 7 ou superior e iOS 16.4 ou superior.
- Manter suporte a Android, iOS e web.
- Usar o Node.js 24 já instalado.
- Não criar diretórios nativos `android` ou `ios`.
- Preservar layout, consulta ao backend Laravel e uso atual de `fetch`.
- Manter Axios instalado.

---

### Task 1: Registrar a linha de base

**Files:**
- Inspect: `mobile-web/package.json`
- Inspect: `mobile-web/package-lock.json`
- Inspect: `mobile-web/app.json`
- Inspect: `mobile-web/App.js`

**Interfaces:**
- Consumes: projeto Expo SDK 49 existente.
- Produces: evidência reproduzível da auditoria e da configuração anterior à migração.

- [ ] **Step 1: Registrar versões diretas**

Run: `npm.cmd ls expo react react-dom react-native react-native-web expo-status-bar axios --depth=0`

Expected: Expo 49, React 18.2, React Native 0.72.5 e Axios 1.18.1 instalados.

- [ ] **Step 2: Reproduzir o diagnóstico de segurança**

Run: `npm.cmd audit --audit-level=low`

Expected: saída não zero com 51 vulnerabilidades, incluindo uma crítica na cadeia transitiva do Expo.

- [ ] **Step 3: Confirmar que não existem diretórios nativos**

Run: `Test-Path -LiteralPath '.\android'; Test-Path -LiteralPath '.\ios'`

Expected: `False` e `False`.

### Task 2: Migrar incrementalmente do SDK 49 ao 52

**Files:**
- Modify: `mobile-web/package.json`
- Modify: `mobile-web/package-lock.json`

**Interfaces:**
- Consumes: projeto gerenciado no Expo SDK 49.
- Produces: árvore de dependências alinhada ao Expo SDK 52.

- [ ] **Step 1: Migrar para SDK 50**

Run: `npm.cmd install expo@^50.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: dependências alinhadas ao SDK 50 e Expo Doctor sem incompatibilidades de versão.

- [ ] **Step 2: Migrar para SDK 51**

Run: `npm.cmd install expo@^51.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: dependências alinhadas ao SDK 51 e Expo Doctor sem incompatibilidades de versão.

- [ ] **Step 3: Migrar para SDK 52**

Run: `npm.cmd install expo@^52.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: dependências alinhadas ao SDK 52 e Expo Doctor sem incompatibilidades de versão.

- [ ] **Step 4: Registrar a etapa**

Run: `git add -- mobile-web/package.json mobile-web/package-lock.json && git commit -m "chore: upgrade mobile app through Expo SDK 52"`

Expected: commit contendo somente os manifests da etapa.

### Task 3: Migrar incrementalmente do SDK 52 ao 54

**Files:**
- Modify: `mobile-web/package.json`
- Modify: `mobile-web/package-lock.json`

**Interfaces:**
- Consumes: árvore alinhada ao Expo SDK 52.
- Produces: árvore alinhada ao Expo SDK 54 com Nova Arquitetura habilitada conforme os padrões do Expo.

- [ ] **Step 1: Migrar para SDK 53**

Run: `npm.cmd install expo@^53.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: dependências alinhadas ao SDK 53; qualquer alerta da Nova Arquitetura deve apontar somente código ou pacote concreto a corrigir.

- [ ] **Step 2: Migrar para SDK 54**

Run: `npm.cmd install expo@^54.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: dependências alinhadas ao SDK 54 e Expo Doctor sem incompatibilidades de versão.

- [ ] **Step 3: Registrar a etapa**

Run: `git add -- mobile-web/package.json mobile-web/package-lock.json && git commit -m "chore: upgrade mobile app through Expo SDK 54"`

Expected: commit contendo somente os manifests da etapa.

### Task 4: Migrar incrementalmente do SDK 54 ao 57

**Files:**
- Modify: `mobile-web/package.json`
- Modify: `mobile-web/package-lock.json`

**Interfaces:**
- Consumes: árvore alinhada ao Expo SDK 54.
- Produces: árvore final alinhada ao Expo SDK 57, React 19.2.3 e React Native 0.86.

- [ ] **Step 1: Migrar para SDK 55**

Run: `npm.cmd install expo@^55.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: dependências alinhadas ao SDK 55 e Expo Doctor sem incompatibilidades de versão.

- [ ] **Step 2: Migrar para SDK 56**

Run: `npm.cmd install expo@^56.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: dependências alinhadas ao SDK 56 e Expo Doctor sem incompatibilidades de versão.

- [ ] **Step 3: Migrar para SDK 57**

Run: `npm.cmd install expo@^57.0.0`

Run: `npx.cmd expo install --fix`

Run: `npx.cmd expo-doctor`

Expected: Expo 57, React 19.2.3, React Native 0.86 e dependências Expo compatíveis.

- [ ] **Step 4: Registrar a etapa**

Run: `git add -- mobile-web/package.json mobile-web/package-lock.json && git commit -m "chore: upgrade mobile app to Expo SDK 57"`

Expected: commit contendo somente os manifests da etapa.

### Task 5: Atualizar configuração obsoleta

**Files:**
- Modify: `mobile-web/app.json`
- Inspect: `mobile-web/babel.config.js`
- Inspect: `mobile-web/App.js`

**Interfaces:**
- Consumes: configuração Expo 49 e dependências Expo 57.
- Produces: configuração válida do Expo 57, sem alterar a interface ou o acesso à API.

- [ ] **Step 1: Demonstrar o alerta da configuração antiga**

Run: `npx.cmd expo config --type public`

Expected: a configuração contém `sdkVersion: "49.0.0"` ou reporta incompatibilidade com o SDK instalado.

- [ ] **Step 2: Remover somente `sdkVersion`**

Modify `mobile-web/app.json` para manter:

```json
{
  "expo": {
    "name": "Petshop Mobile Web",
    "slug": "petshop-mobile-web",
    "version": "1.0.0",
    "platforms": ["ios", "android", "web"],
    "orientation": "portrait",
    "assetBundlePatterns": ["**/*"]
  }
}
```

- [ ] **Step 3: Validar configuração**

Run: `npx.cmd expo config --type public`

Expected: configuração resolvida sem `sdkVersion` fixo e sem erro.

- [ ] **Step 4: Registrar a configuração**

Run: `git add -- mobile-web/app.json && git commit -m "chore: modernize Expo app configuration"`

Expected: commit contendo apenas `mobile-web/app.json`.

### Task 6: Validar aplicativo e segurança

**Files:**
- Inspect: `mobile-web/package.json`
- Inspect: `mobile-web/package-lock.json`
- Inspect: `mobile-web/app.json`
- Inspect: `mobile-web/App.js`
- Generated and ignored: `mobile-web/dist/`

**Interfaces:**
- Consumes: projeto final no Expo SDK 57.
- Produces: evidência de integridade da configuração, build web e auditoria.

- [ ] **Step 1: Executar diagnóstico completo**

Run: `npx.cmd expo-doctor`

Expected: todas as verificações aprovadas.

- [ ] **Step 2: Gerar build web**

Run: `npx.cmd expo export --platform web --output-dir dist`

Expected: exit code 0 e bundle web gerado em `mobile-web/dist`.

- [ ] **Step 3: Auditar a árvore final**

Run: `npm.cmd audit --audit-level=low`

Expected: `found 0 vulnerabilities`.

- [ ] **Step 4: Conferir versões e escopo**

Run: `npm.cmd ls expo react react-dom react-native react-native-web expo-status-bar axios --depth=0`

Expected: versões compatíveis com SDK 57 e Axios instalado.

Run: `Test-Path -LiteralPath '.\android'; Test-Path -LiteralPath '.\ios'`

Expected: `False` e `False`.

- [ ] **Step 5: Registrar qualquer ajuste final necessário**

Run: `git status --short`

Expected: somente mudanças intencionais em `mobile-web`; se houver ajuste corretivo em `App.js` ou `babel.config.js`, registrá-lo com `git add -- <arquivo>` e `git commit -m "fix: align mobile app with Expo SDK 57"`.
