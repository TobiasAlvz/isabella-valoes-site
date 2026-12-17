# Isabella Valões Advocacia

Revisão técnica inicial — homologação, não publicar em produção sem aprovação.
Base original: ZIP do repositório TobiasAlvz/isabella-valoes-site, commit cc799a5f815c0e0e2a531c843c1321c2794c40f5.

## Executar no Windows (PowerShell)
Use Node.js 24 (testado com 24.24.0). Abra a pasta do projeto no VS Code.
```powershell
npm ci
npm run dev
```
Validação:
```powershell
npm run lint
npm run test:routes
npm run build
npm run preview
```

## Revisão 1
- Preservação do design e da stack React/TypeScript/Vite/Tailwind.
- Destinos corrigidos de escritório, equipe e contato; links provisórios de conteúdos e serviços substituídos por rótulos honestos e destinos disponíveis. Artigos e páginas detalhadas ainda pendentes.
- Contatos centralizados em src/data/contact.ts com os dados apresentados no site original; confirmar com a responsável.
- Rota de privacidade preliminar e fallback visual de página não encontrada (não representa HTTP 404 no rewrite SPA).
- Metadados de página no componente PageMetadata, idioma pt-BR e favicon existente.
- Noindex em toda a homologação, remover em index.html e PageMetadata.tsx apenas quando o conteúdo for aprovado e o domínio final definido. Não utilizar robots como segurança.
- Foco visível, ajuste do cabeçalho fixo, menu fechado inerte, Escape e movimento reduzido via CSS. Testes manuais de acessibilidade ainda pendentes.
- Cabeçalhos básicos adicionados ao vercel.json, não validados em implantação real.
- Removidos imports duplicados de fontes e adicionadas exclusões de segredos no .gitignore.

## Validações
- npm ci --ignore-scripts: sucesso.
- npm run lint: sucesso.
- npm run build: sucesso (TypeScript e Vite).
- npm run test:routes: renderização em memória das dez rotas, H1 e links provisórios.
- Teste de navegador local não concluído: binário Chromium ausente neste ambiente.
- Testes de responsividade, contraste, menu interativo, Lighthouse, audit de dependências e validação dos headers em produção ficam pendentes. Não há declaração de conformidade.

## Antes de publicar
Confirmar nome e OAB/registro, biografia, fotografias autorizadas, contatos, endereços, domínio oficial e tratamento real de dados. A página de privacidade é uma minuta incompleta; revisar juridicamente. Publicar conteúdos revisados. Verificar política de cookies, SEO técnico, sitemap, canonical, status HTTP, acessibilidade, segurança e performance. Revisar os cabeçalhos na Vercel. Não inserir segredos no frontend.

## Git
O ZIP não inclui .git. Preserve o repositório existente e copie os arquivos revisados para uma branch de homologação; confira o diff antes de commit/push. Não sobrescreva a branch main automaticamente.
