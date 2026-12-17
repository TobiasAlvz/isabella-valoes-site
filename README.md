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

## Validações da revisão 1 (histórico)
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

## Revisão 2 — site simples e acessível
- Página inicial enxuta, linguagem cotidiana, tipografia maior, oito cards de benefícios com páginas próprias, dúvidas expansíveis, contatos e unidades.
- Artes originais fornecidas pelo escritório, cinco arquivos WebP distintos (duplicados removidos). Aplicação em cabeçalho, páginas institucionais e cartão digital baixável. QR do cartão decodifica para o número oficial de WhatsApp.
- E-mail e Instagram extraídos do cartão. Confirmar titularidade e atualidade com a responsável antes de publicar.
- Perfil Google de Serra Talhada vinculado pelo Place ID ChIJZX01w4MXpwcR6JYsUhNvr4g. A seção "Avaliações no Google" abre o perfil original, sem armazenar ou republicar comentários e sem apresentar nota/quantidade estática. Arcoverde: link de pesquisa do endereço informado pelo escritório; perfil de avaliações não confirmado. Não há API ou widget de avaliações incorporado. Antes de implementar exibição de avaliações no próprio site, validar ética profissional, permissões, termos e requisitos de integração do Google.
- Metadados específicos por página após carregamento SPA; noindex está em index.html. Canonical, sitemap, renderização estática e domínio definitivo continuam pendentes.
- Conteúdos resumidos de orientação geral; revisar juridicamente antes de publicar. Referência pública: https://www.gov.br/inss/pt-br
- Normas de publicidade profissional: https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021
- Referência técnica de links: https://developers.google.com/maps/documentation/urls/get-started
- Regras para eventual integração futura: https://developers.google.com/maps/documentation/places/web-service/policies

### Resultados da revisão 2
- Lint e build aprovados.
- Renderização de 19 rotas em memória (incluindo 8 páginas de benefícios e 2 casos de rota inexistente).
- Navegação com Chromium local de teste: 19 rotas x 5 larguras (320, 375, 768, 1024, 1440 px), sem rolagem horizontal detectada, sem erro de JavaScript, H1 e description únicos, sem links "#" e sem imagens completas com falha. Interações de menu mobile, Escape, card de benefício e FAQ verificadas; destino do link de avaliações conferido, sem validar a abertura externa no navegador de teste.
- Inspeção visual de desktop e mobile realizada. Auditorias completas WCAG/Lighthouse, dependências, política de privacidade e segurança em implantação real ainda não executadas.
- A versão não foi publicada. Continuam pendentes OAB/registro e foto verdadeira autorizada da Dra. Isabella/equipe; não foram inventados. Não remover o noindex antes de aprovação.
