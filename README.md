# Isabella Valões Advocacia — versão 7

Site institucional de Direito Previdenciário. Atendimento online em todo o Brasil e presencial em Serra Talhada e Arcoverde (PE).

## O que mudou

Na página inicial e em Contato, o menu Avaliações leva diretamente aos cartões. O mapa de Serra Talhada fica recolhido junto aos endereços e abre por escolha do visitante.

A versão sem chave usa três trechos editoriais públicos, com nomes abreviados, estrelas, nota geral, total, data da consulta e links individuais do Google Maps. A consulta de 16/12/2026 registrou nota 5,0 em 291 avaliações no perfil de Serra Talhada. A data se refere à consulta, não à publicação de cada comentário. A manutenção desses dados é manual em `src/data/reviewExcerpts.ts`. Em caso de alteração, exclusão na origem ou solicitação de retirada, atualize o arquivo e publique o projeto novamente. Não armazene respostas da API no arquivo editorial.

A visualização sem chave funciona mesmo sem o servidor de avaliações. A integração automática é opcional. Quando a API entrega avaliações com texto, elas substituem o conjunto editorial na página, mantendo a ordem do Google. A integração pode mostrar nomes completos, fotos e relatos sobre processos. A responsável pelo escritório deve avaliar o uso público dos trechos e o risco ético da exibição de depoimentos na publicidade da advocacia. Consulte o Provimento 205/2021 do Conselho Federal da OAB.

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
npm run test:reviews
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
- `api/reviews.ts` e `server/google-reviews.ts`: endpoint da Vercel e integração server-side do Google Places API (New).
- `scripts/check-reviews.mjs`: teste automatizado de integração usando dados sintéticos apenas durante o teste.

## Publicação na Vercel

O ZIP contém o projeto completo, sem `node_modules`, `dist`, segredos ou histórico Git. Extraia em uma pasta separada, copie os arquivos para o repositório existente em uma branch própria, confira o diff e faça commit. A pasta que contém package.json, src e api deve ser a raiz do projeto Vercel. Evite criar uma segunda pasta do projeto dentro da atual.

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

Depois do deploy, abra /#avaliacoes e /contato. Confira os três cartões com links individuais e o botão de mapa ao lado dos endereços. A versão publicada anteriormente não contém essa apresentação.

## Atualização automática opcional

Use um projeto Google Cloud com a Places API (New) e faturamento habilitados. Antes de ativar a integração, configure limites de uso, restrições da chave e acompanhamento de custos. As consultas podem gerar cobrança. Defina no servidor Vercel `GOOGLE_REVIEWS_ENABLED=true` e `GOOGLE_PLACES_API_KEY` com o valor restrito ao servidor. Nunca use o prefixo VITE_ na chave nem grave credenciais no repositório. Faça novo deploy após mudar as variáveis.

A rota /api/reviews funciona no servidor de desenvolvimento, no preview do Vite e na função da Vercel. A interface consulta essa rota quando a seção se aproxima da área visível. Erros de rede, ausência de credenciais e respostas sem avaliações com texto preservam os trechos datados. A integração remota foi testada com dados simulados, sem consumo de uma chave faturável.

## Gerar apresentação local no PowerShell

```powershell
$env:VITE_INDEXABLE = "false"
$env:VITE_PORTABLE_PREVIEW = "true"
npm run build -- --outDir dist-presentation
node scripts/pack-presentation.mjs dist-presentation Isabella-Valoes-Advocacia.html
Remove-Item Env:VITE_PORTABLE_PREVIEW
```

O HTML inclui as páginas, fontes e imagens. Usa os trechos datados. Apenas o mapa e links externos dependem de internet. Não configure VITE_PORTABLE_PREVIEW na Vercel.

## Referências

- https://developers.google.com/maps/documentation/places/web-service/policies
- https://developers.google.com/maps/documentation/places/web-service/place-details
- https://www.oab.org.br/leisnormas/legislacao/provimentos/205-2021
- https://www.gov.br/inss/pt-br
