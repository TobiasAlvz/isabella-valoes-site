# Isabella Valões Advocacia — versão 4 — WhatsApp e avaliações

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

## Ativar os comentários do Google dentro do site

**O WhatsApp e o mapa incorporado não exigem chave nova.** O Google Places API (New) exige uma chave de API válida e uma conta de faturamento. A chave não deve ser enviada por mensagem, inserida no frontend nem gravada no GitHub.

1. No Google Cloud Console, use um projeto autorizado pelo escritório, vincule o faturamento, habilite **Places API (New)**, crie uma chave restrita à Places API (New) e configure limites de uso e alertas de orçamento. A leitura de comentários está no SKU Place Details Enterprise + Atmosphere; pode gerar custos. Um alerta de orçamento não interrompe automaticamente cobranças: configure quotas e, se disponível, regras de rate limiting da Vercel para `/api/reviews`.
2. Nas variáveis de ambiente do projeto Vercel, adicione **GOOGLE_PLACES_API_KEY** com a chave secreta e **GOOGLE_REVIEWS_ENABLED=true**. Não utilize prefixo `VITE_` para a chave. Confirme que a responsável pelo escritório aprovou a publicação de avaliações de clientes, considerando as regras de publicidade da OAB.
3. Faça novo deploy. Ao entrar na seção, o servidor consulta os dados do perfil oficial e apresenta os comentários disponíveis. Sem chave, com a opção desabilitada ou em caso de erro, o mapa oficial e o link direto continuam disponíveis. O mapa não exibe necessariamente os textos completos das avaliações.
4. Para teste local, copie `.env.example` para `.env.local` e preencha as variáveis de servidor. Vite dev e preview incluem middleware de teste. Nunca comite `.env.local`.

A chave não foi fornecida, e não houve consulta real da API faturável ou deploy neste ambiente. Os testes do endpoint foram executados com respostas sintéticas e fallback real do servidor sem chave. Foram incluídas restrições de requisição, timeout e resposta no-store, mas estas não substituem limites de faturamento/rate limiting nem auditoria de segurança. A exibição em produção precisa ser validada com a configuração autorizada.

Referências:
- https://developers.google.com/maps/documentation/places/web-service/place-details
- https://developers.google.com/maps/documentation/places/web-service/policies
- https://developers.google.com/maps/documentation/places/web-service/usage-and-billing
- https://deoab.oab.org.br/pages/materia/1026057

## Identidade e integrações reais

- Artes fornecidas pelo escritório e identidade em tons originais. Não foram criadas fotografias falsas nem copiados retratos de clientes.
- Instagram oficial consultado diretamente no perfil público em 16/12/2026. Links para o perfil e destaques Benefícios, Dúvidas e Equipe. O acesso aos destaques pode depender de login. Não há integração de feed nem cópia de fotografias; o acesso ocorre no Instagram.
- Número de OAB/PE 61.641, constante do material institucional fornecido e encontrado em publicações judiciais públicas. Nome profissional no rodapé e na página equipe.
- Google: perfil de Serra Talhada por Place ID ChIJZX01w4MXpwcR6JYsUhNvr4g. Conferido diretamente no Google Maps em 16/12/2026 (5,0 e 291 avaliações naquele momento). O site não fixa esses números no conteúdo. Na página inicial e em Contato, exibe a incorporação oficial do mapa, carregada sob demanda quando a seção entra na área próxima do viewport, e permite ocultá-la. Com a integração Places API (New) habilitada, exibe nota, quantidade e até 5 avaliações retornadas pelo Google, em ordem de relevância, com autores e links de origem. Não mantém cópias estáticas dos comentários. O mapa de Arcoverde usa pesquisa do endereço informado; perfil de avaliações daquela unidade não verificado.
- WhatsApp flutuante verde em todas as rotas, com destino ao número oficial (87) 9 9138-8383.
- Contato por WhatsApp, e-mail, Instagram e mapas. QR do cartão oficial decodifica para o mesmo WhatsApp.
- O site não possui formulários de coleta, cadastro ou analytics próprios. A incorporação oficial do Google Maps e avatares públicos podem carregar recursos de terceiros; o aviso de privacidade foi atualizado. O aviso de privacidade descreve este site, não todo o tratamento do escritório. Seu conteúdo não equivale a auditoria jurídica de conformidade.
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
4. WhatsApp flutuante, mapa oficial incorporado e integração opcional para avaliações do Google, com controle de credenciais e fallback.

## Validação

- Lint, TypeScript e builds de homologação e produção indexável: aprovados.
- Renderização em memória de 19 rotas (incluindo duas inexistentes): aprovada.
- Robots, canonical inicial e sitemap de 17 rotas: conferidos no build indexável. HTML noindex verificado no padrão de homologação.
- Chromium local: 19 rotas × 5 larguras (320, 375, 768, 1024 e 1440 px), sem rolagem horizontal, falha de imagem detectada, erro JavaScript ou link provisório. H1 e meta description únicos. Menu mobile, Escape, navegação de benefício, FAQ e URL do Google verificados.
- Axe-core: nenhum apontamento automático das regras WCAG 2/2.1/2.2 A/AA disponíveis selecionadas em 5 páginas × 2 larguras (375 e 1440 px), após correção do nome acessível dos links da marca. Isso não equivale a uma auditoria completa.
- Inspeção visual em desktop e mobile. Movimento reduzido respeitado por CSS e pelo observador; textos visíveis independentemente de animações.
- Build final de homologação: cerca de 780 KB descompactados, incluindo fontes locais e imagens.
- Testes de avaliações: 5 casos de servidor aprovados; status desabilitado sem chave, preservação de avaliações e ordenação, chave não incluída na URL/resposta, erro de terceiro e bloqueio de solicitações simples externas. Interface com respostas sintéticas em 4 larguras aprovada, incluindo presença de avaliação desfavorável, texto escapado e controle do mapa. Nenhum depoimento de teste aparece na publicação.
- Não auditados: análise integral de segurança e dependências, verificação completa WCAG por usuários, Core Web Vitals em produção, entrega externa das páginas e cabeçalhos finais na Vercel, disponibilidade futura de links de terceiros, conformidade legal integral.

- Auditoria das dependências: tentativa de `npm audit --omit=dev` excedeu o limite de tempo sem resultado; a análise de vulnerabilidades de dependências continua pendente.

## Versão 5 — apresentação final

- Guias individuais dos oito temas, com situações comuns, documentos úteis, respostas objetivas e links oficiais para leitura. Informações gerais, sem promessas de resultado.
- Página inicial e páginas institucionais reescritas; etapas do atendimento com conteúdo concreto; sete dúvidas frequentes; página de conteúdos reorganizada. Mantida a identidade oficial e a navegação.
- Removidos avisos internos da área pública. O mapa e o acesso direto ao perfil do Google permanecem disponíveis; os textos das avaliações dependem da integração oficial habilitada descrita acima.
- **Apresentação independente:** execute `VITE_INDEXABLE=false VITE_PORTABLE_PREVIEW=true npm run build -- --outDir /tmp/iv-presentation-build` e `node scripts/pack-presentation.mjs /tmp/iv-presentation-build isabella-valoes-apresentacao.html`. Abra o HTML salvo diretamente no Chrome ou Edge. Todas as rotas, fontes e artes estão incluídas no arquivo. O mapa do Google e os links externos dependem de Internet. A prévia usa o mapa oficial e não consulta a API faturável.
- Validação desta versão: lint e build aprovados, 19 rotas em 5 larguras, 5 testes do servidor de avaliações, interface de avaliações testada com fixtures em 4 larguras, 10 varreduras automatizadas de acessibilidade sem violações detectadas. A apresentação local foi testada no Chromium, inclusive navegação por benefícios, contato, menu mobile, WhatsApp e presença do iframe oficial; carregamento efetivo do mapa depende da conexão e das permissões do navegador.
- Código pronto para implantação; a versão Vercel existente ainda não foi alterada por falta de acesso de escrita ao repositório e à hospedagem.

## Versão 6 — atendimento nacional

- O destaque “Atendimento online em todo o Brasil” está na primeira tela, antes dos botões de contato, em desktop e mobile.
- Cobertura nacional reforçada em benefícios, guias, escritório, equipe, atendimento, contato, FAQ, rodapé e metadados da página; unidades físicas identificadas separadamente em Serra Talhada e Arcoverde (PE).
- Mantidos identidade visual, rotas, fontes locais, imagens oficiais, WhatsApp flutuante, Instagram, Google Maps, API opcional de avaliações e configurações Vercel.
- Validação: lint, TypeScript, build, 19 rotas (19 × 5 larguras no Chromium), menu mobile, WhatsApp, FAQ, Google e 5 testes da API de avaliações. Testes de interface das avaliações em 4 larguras e 10 verificações automáticas de acessibilidade sem violações detectadas. Inspeção visual da primeira tela em desktop e celular.
- A publicação permanece sob responsabilidade da implantação Vercel; a chave de servidor da Places API continua necessária para apresentar os textos dos comentários do Google.
