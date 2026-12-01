# Campanhas do Pero — estrutura consolidada

## Como funciona

- `index.html`: portal principal e cards de campanhas. O tema próprio está em `css/portal.css`.
- `css/style.css`: tokens de cores, fontes, reset e utilitários.
- `css/layout.css`: estrutura, navegação e grids.
- `css/componentes.css`: cards, botões, tabelas e demais componentes básicos.
- `css/editorial.css`: componentes editoriais reutilizáveis (retratos de NPCs, molduras, ornamentos, spoilers, títulos, painéis e responsividade).
- `js/main.js`: menu, rodapé, alternância de tema, spoilers e registros JSON.
- `OOTA/`: campanha existente, preservada com tema Old Dark Fantasy próprio. O tema claro permanece em pergaminho; o escuro em preto, vinho e ouro envelhecido.
- `EmProd/`: modelo neutro para copiar e personalizar. Consulte `EmProd/LEIA-ME.md`.

## Instalação

Extraia o ZIP e copie o conteúdo da pasta `Campanhas` para a raiz do seu projeto. Faça backup antes de substituir arquivos. O pacote não contém `.git`: mantenha o diretório Git do seu repositório original. Nenhum commit ou publicação foi realizado.

Para testar localmente, execute `python -m http.server 8000` na raiz do projeto e abra `http://localhost:8000/`. Os grids usam `fetch` para carregar JSON e podem não funcionar ao abrir o HTML diretamente por `file://`.

## Convenções

- A campanha importa os quatro CSS compartilhados a partir de seu `css/campanha.css`; ajustes de identidade específicos devem ficar nesse arquivo.
- Os registros são definidos nos `itens.json` de cada seção. `href` e `imagem` são relativos ao JSON; respeite os nomes exatos, incluindo maiúsculas, hífens e espaços.
- `oculto: true` oculta o card das listas gerais. `data-ids` inclui registros explicitamente; `data-ocultos="true"` permite listar ocultos. Nenhuma dessas opções restringe acesso direto ao arquivo.
- `embreve: true` cria card não clicável para conteúdo em desenvolvimento.
- `.btn-spoiler` e `.spoiler-mestre[hidden]` mantêm as informações do Mestre fechadas inicialmente. Use `aria-controls` para identificar o bloco. Spoiler não é autenticação.
- Os modelos e exemplos trazem comentários para inserir imagens, símbolos e mapas.

## Alterações da consolidação

- Portal em cinzas e brancos no tema escuro; azul, dourado e branco no claro.
- OOTA: tema exclusivo preservado, componentes comuns extraídos para a base editorial, retratos e apresentações públicas dos 45 NPCs alinhados e spoilers mantidos. Os estados `oculto` foram preservados exatamente como vieram no ZIP mais recente.
- Correção de caminhos de imagens e páginas, inclusive Xalith, registros de personagens, navegação entre capítulos, lista de sessões e filtro de prisioneiros em ch1. Páginas futuras sem arquivo ficam identificadas como em preparação, sem links quebrados. A página vazia `sobre-racas.html` ganhou apenas um aviso de preparação, sem conteúdo inventado.
- EmProd: nove seções completas, registros JSON, exemplos neutros e instruções de duplicação. O conteúdo demonstrativo antigo, que fazia referência a OOTA, foi substituído por modelos genéricos.
- Não alteramos o conteúdo narrativo dos capítulos nem os segredos dos NPCs. Foram ajustados caminhos, marcadores, estruturas HTML e componentes visuais.

## Validação

Verificação estática dos caminhos locais, JSON, IDs e âncoras; verificação de sintaxe do JavaScript. A abertura de um servidor local no Chromium foi bloqueada pelas restrições do ambiente de execução. A renderização completa e os testes interativos no navegador ainda devem ser conferidos no ambiente de desenvolvimento do projeto.
