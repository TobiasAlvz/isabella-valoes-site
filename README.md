# Isabella Valões Advocacia — versão visual 3

Site institucional em português, com foco em Direito Previdenciário e atendimento simples. Base: projeto React + TypeScript + Vite + Tailwind fornecido pelo escritório. Esta versão preserva as rotas e funcionalidades existentes e aplica uma identidade visual própria em azul-marinho, dourado e creme.

## Executar no Windows (PowerShell)

Abra a pasta do projeto no VS Code. Use Node.js 24 (testado em 24.24.0).

```powershell
npm ci
npm run dev
```

Para conferir o projeto e gerar os arquivos de distribuição:

```powershell
npm run lint
npm run test:routes
npm run build
npm run preview
```

## Estrutura

- `src/App.tsx`: rotas e estrutura principal.
- `src/components/home/`: seções da página inicial, incluindo Instagram e Google.
- `src/components/layout/`: cabeçalho, rodapé, metadados e motion por interseção.
- `src/components/ui/`: links e cards reutilizáveis.
- `src/pages/`: páginas institucionais, dúvidas, contatos e detalhes dos benefícios.
- `src/data/contact.ts`: informações profissionais e contatos centralizados.
- `src/data/services.ts`: benefícios e descrições.
- `src/data/routes.ts`: rotas públicas para indexação.
- `src/index.css`: sistema visual, responsividade e animações.
- `public/marca/`: cinco artes WebP originais fornecidas pelo escritório.
- `vite.config.ts`: configuração de build e indexação opt-in.
- `vercel.json`: rewrite SPA e cabeçalhos básicos de segurança.
- `scripts/check-routes.mjs`: teste automatizado de renderização das rotas.

## Publicação na Vercel

O ZIP contém o projeto completo, sem `node_modules`, `dist`, segredos ou histórico Git. Extraia em uma pasta separada, copie os arquivos para o repositório existente em uma branch própria, confira o diff e faça commit. A implantação pelo GitHub/Vercel depende de acesso ao repositório, que não foi concedido nesta sessão.

Use o preset Vite, comando de build `npm run build` e diretório de saída `dist` (a Vercel instala dependências). Para produção indexável, configure as variáveis exclusivamente no ambiente Production da Vercel:

- `VITE_INDEXABLE=true`
- `VITE_SITE_URL=https://isabella-valoes-site.vercel.app` (substituir pelo domínio definitivo se houver).

Em desenvolvimento e nas prévias, deixe `VITE_INDEXABLE=false` ou ausente. O HTML terá noindex e nofollow; isso não significa controle de acesso. A build indexável gera robots.txt, sitemap.xml com 17 rotas, canonical inicial e imagem Open Graph. A SPA atualiza canonical e metadados após carregamento; não há pré-renderização por rota e a página de erro visual não garante HTTP 404 no servidor.

Exemplo de build local indexável, caso necessário:

```powershell
$env:VITE_INDEXABLE = "true"
$env:VITE_SITE_URL = "https://isabella-valoes-site.vercel.app"
npm run build
```

Nenhuma mudança foi enviada ao GitHub nem publicada nesta sessão.

## Identidade e integrações reais

- Artes fornecidas pelo escritório e identidade em tons originais. Não foram criadas fotografias falsas nem copiados retratos de clientes.
- Instagram oficial consultado diretamente no perfil público em 16/12/2026. Links para o perfil e destaques Benefícios, Dúvidas e Equipe. O acesso aos destaques pode depender de login. Não há integração de feed nem cópia de fotografias; o acesso ocorre no Instagram.
- Número de OAB/PE 61.641, constante do material institucional fornecido e encontrado em publicações judiciais públicas. Nome profissional no rodapé e na página equipe.
- Google: perfil de Serra Talhada por Place ID ChIJZX01w4MXpwcR6JYsUhNvr4g, com acesso às avaliações diretamente no Google. Não são exibidos depoimentos nem notas estáticas, não existe API de Places nem widget. O mapa de Arcoverde usa pesquisa do endereço informado; perfil de avaliações daquela unidade não verificado.
- Contato por WhatsApp, e-mail, Instagram e mapas. QR do cartão oficial decodifica para o mesmo WhatsApp.
- O site não possui formulários de coleta, cadastro, analytics ou scripts de redes sociais incorporados. O aviso de privacidade descreve este site, não todo o tratamento do escritório. Seu conteúdo não equivale a auditoria jurídica de conformidade.
- Conteúdos sobre benefícios são informativos, sem promessas de concessão.

Referências para manutenção:
- https://www.instagram.com/isabellavaloes.adv/
- https://www.gov.br/inss/pt-br
- https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021
- https://www.oab.org.br/leisnormas/legislacao/resolucoes/02-2015
- https://developers.google.com/maps/documentation/urls/get-started
- https://developers.google.com/maps/documentation/places/web-service/policies

## Evolução da versão

1. Revisão inicial: correção de rotas, links provisórios, centralização de contatos e base de segurança.
2. Site simples: nova estrutura de benefícios, linguagem popular, imagens oficiais, dúvidas e unidades.
3. Redesign: cabeçalho escuro, hero com escudo oficial, dourado metálico, cards com hierarquia visual, seções editoriais, animações leves, links do Instagram, OAB identificada, aviso de privacidade atualizado, fontes latinas locais e indexação controlada.

## Validação

- Lint, TypeScript e builds de homologação e produção indexável: aprovados.
- Renderização em memória de 19 rotas (incluindo duas inexistentes): aprovada.
- Robots, canonical inicial e sitemap de 17 rotas: conferidos no build indexável. HTML noindex verificado no padrão de homologação.
- Chromium local: 19 rotas × 5 larguras (320, 375, 768, 1024 e 1440 px), sem rolagem horizontal, falha de imagem detectada, erro JavaScript ou link provisório. H1 e meta description únicos. Menu mobile, Escape, navegação de benefício, FAQ e URL do Google verificados.
- Axe-core: nenhum apontamento automático das regras WCAG 2/2.1/2.2 A/AA disponíveis selecionadas em 5 páginas × 2 larguras (375 e 1440 px), após correção do nome acessível dos links da marca. Isso não equivale a uma auditoria completa.
- Inspeção visual em desktop e mobile. Movimento reduzido respeitado por CSS e pelo observador; textos visíveis independentemente de animações.
- Build final de homologação: cerca de 768 KB descompactados, incluindo fontes locais e imagens.
- Não auditados: análise integral de segurança e dependências, verificação completa WCAG por usuários, Core Web Vitals em produção, entrega externa das páginas e cabeçalhos finais na Vercel, disponibilidade futura de links de terceiros, conformidade legal integral.
