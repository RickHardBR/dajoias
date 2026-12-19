# Histórico de Atualizações — Darlene Joias

## 19/12/2026 — Configuração de `.gitignore`, inicialização do Git e publicação no GitHub
- **Resumo das alterações**:
  - Criado o arquivo `.gitignore` ignorando `node_modules/`, `dist/`, logs e variáveis de ambiente.
  - Inicializado o repositório Git isolado na pasta `Darlene Joias`, realizado commit inicial e enviado (`push`) para `https://github.com/RickHardBR/dajoias.git`.
- **Arquivos impactados**:
  - `.gitignore`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).

## 19/12/2026 — Ajuste de visibilidade da marca d'água
- **Resumo das alterações**:
  - Aumentada a opacidade da marca d'água nas fotos de `0.16` para `0.28`, levemente ampliada e adicionado `drop-shadow` sutil para melhor contraste em fotos claras.
- **Arquivos impactados**:
  - `src/components/ProductCard/ProductCard.tsx`
  - `src/components/ProductModal/ProductModal.tsx`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).

## 19/12/2026 — Regra estrita de número par na tela principal com avisos no Admin
- **Resumo das alterações**:
  - Forçada a exibição estrita de número par de peças na tela principal (`CatalogView.tsx`), evitando que sobre uma peça isolada caso o total marcado seja ímpar.
  - Adicionados avisos inteligentes e botões de ajuste rápido no painel Admin (`AdminPanel.tsx`): quando faltar peça (ex: 5 de 6), pede para marcar mais 1 ou oferece botão para ajustar o limite para 4; quando passar (ex: 7 de 6), pede para retirar 1 ou oferece botão para aumentar o limite para 8 (e marcar mais 1).
- **Arquivos impactados**:
  - `src/components/CatalogView/CatalogView.tsx`
  - `src/components/AdminPanel/AdminPanel.tsx`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).

## 19/12/2026 — Curadoria da tela principal (número par) e marca d'água nas fotos
- **Resumo das alterações**:
  - Adicionado o campo `featured` nas joias e `homeLimit` (sempre número par: `2, 4, 6, 8, 10, 12, 16, 20`) nas configurações da loja.
  - Criado no painel Admin o seletor de quantidade par para a tela principal, filtro da lista (`Todas`, `Na Tela Principal`, `Fora da Tela Principal`), checkbox no formulário de cadastro/edição e botão rápido de estrela (`Star`) em cada peça.
  - Adicionada marca d'água suave (`opacity: 0.16`, `mix-blend-mode: lighten`) com o símbolo oficial (`/favicon.png`) sobre as fotos nos cards da vitrine e no modal de detalhes.
- **Arquivos impactados**:
  - `src/types/catalog.ts`, `src/data/initialData.ts`, `src/services/storageService.ts`, `src/context/CatalogContext.tsx`
  - `src/components/CatalogView/CatalogView.tsx`
  - `src/components/ProductCard/ProductCard.tsx`, `src/components/ProductModal/ProductModal.tsx`
  - `src/components/AdminPanel/AdminPanel.tsx`, `src/components/AdminPanel/ProductForm.tsx`, `src/components/AdminPanel/SettingsManager.tsx`
  - `src/components/ProductCard/ProductCard.test.tsx`, `src/components/ProductModal/ProductModal.test.tsx`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).

## 19/12/2026 — Adição da logo oficial e favicon
- **Resumo das alterações**:
  - Salva a imagem 1 em `public/logo.jpg` e integrada ao cabeçalho (`Header`) com blend escuro para encaixe perfeito no fundo preto.
  - Salva a imagem 2 em `public/favicon.png` e configurada como `icon` e `apple-touch-icon` no `index.html`.
- **Arquivos impactados**:
  - `public/logo.jpg`
  - `public/favicon.png`
  - `index.html`
  - `src/components/Header/Header.tsx`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).

## 19/12/2026 — Redesign do menu de categorias e subcategorias (sem scroll)
- **Resumo das alterações**:
  - Removida a barra de rolagem horizontal das categorias e subcategorias.
  - Implementado menu editorial inspirado em alta joalheria: no desktop, categorias em tipografia refinada com quebra automática centralizada (`flex-wrap: wrap`) e filete dourado animado no item ativo; no mobile, seletor expansível com grade de 2 colunas para manter a tela limpa.
  - Subcategorias reorganizadas em chips sutis com quebra automática centralizada, também sem scroll.
  - Atualizado o teste unitário do `CategoryFilter` para cobrir o menu expansível mobile.
- **Arquivos impactados**:
  - `src/components/CategoryFilter/CategoryFilter.tsx`
  - `src/components/CategoryFilter/CategoryFilter.test.tsx`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).

## 19/12/2026 — Ampliação do catálogo de categorias e subcategorias
- **Resumo das alterações**:
  - Ampliada a lista inicial de categorias de 5 para **14 categorias** completas de joalheria/semijoias, com **69 subcategorias** no total (incluindo Alianças, Gargantilhas & Chokers, Colares, Pingentes, Tornozeleiras, Piercings, Infantil & Baby, Masculino e Acessórios & Cuidados).
  - Atualizada a versão da chave de categorias no `LocalStorage` (`darlene_joias_categories_v2`) para carregar automaticamente a nova estrutura.
- **Arquivos impactados**:
  - `src/data/initialData.ts`
  - `src/services/storageService.ts`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).

## 19/12/2026 — Criação inicial do catálogo e painel administrativo
- **Resumo das alterações**:
  - Criado o projeto **Darlene Joias** em React + TypeScript + Vite com estilização em **Styled Components**.
  - Implementado o tema visual preto profundo com detalhes e títulos em dourado (`Cinzel`) e textos em prata (`Montserrat`).
  - Criada a vitrine pública com busca, filtro por **Categorias** (Pulseiras, Brincos, Correntes, Conjuntos, Anéis) e **Subcategorias**.
  - Padronização rigorosa das fotos das joias em proporção `1:1` (`aspect-ratio: 1 / 1` + `object-fit: cover`) e recorte automático para upload via celular.
  - Suporte a preço opcional (exibe valor em `R$` ou a palavra **"Consulte"**) e modal de detalhes com botão **"Consultar no WhatsApp"** levando mensagem pronta com o nome da peça.
  - Criado o **Painel Administrativo mobile-first** protegido por PIN (padrão `1234`), com gestão completa de joias, categorias/subcategorias e configurações da loja (WhatsApp, nome e PIN) persistidos em `LocalStorage`.
  - Adicionados testes unitários com **Vitest + React Testing Library** para os componentes principais.
- **Principais arquivos criados**:
  - `package.json`, `tsconfig.json`, `vite.config.ts`, `index.html`
  - `src/styles/theme.ts`, `src/styles/GlobalStyles.ts`, `src/styles/styled.d.ts`
  - `src/types/catalog.ts`, `src/data/initialData.ts`, `src/services/storageService.ts`, `src/utils/formatters.ts`
  - `src/context/CatalogContext.tsx`
  - `src/components/Header/Header.tsx` (+ teste)
  - `src/components/CategoryFilter/CategoryFilter.tsx` (+ teste)
  - `src/components/ProductCard/ProductCard.tsx` (+ teste)
  - `src/components/ProductModal/ProductModal.tsx` (+ teste)
  - `src/components/CatalogView/CatalogView.tsx`
  - `src/components/AdminPanel/AdminPanel.tsx` (+ `AdminLogin.tsx`, `ProductForm.tsx`, `CategoryManager.tsx`, `SettingsManager.tsx` e teste)
  - `src/App.tsx`, `src/main.tsx`
- **Status dos testes e build**:
  - Testes (`npm test`): **5 arquivos / 6 testes passando**.
  - Build (`npm run build`): **Sucesso** (`tsc -b && vite build` sem erros).
