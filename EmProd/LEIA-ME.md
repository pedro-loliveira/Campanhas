# EmProd — modelo de campanha

1. Copie a pasta `EmProd/` ao lado de `OOTA/`, renomeando-a com o identificador da nova campanha.
2. Edite `campanha.js` (nome, abreviação, apelido, descrição, status, sistema, cenário, tom). Preserve `raiz`.
3. Personalize `css/campanha.css`, mantendo as quatro importações compartilhadas. Ajuste os tokens dos dois temas.
4. Adicione imagens em `assets/images/` e `assets/npcs/`. Há exemplos comentados no HTML.
5. Cada seção tem um `index.html`, `itens.json` e uma página de exemplo. Duplique o exemplo da própria seção para criar um item; os caminhos relativos já estão corretos. Substitua ou remova os itens de demonstração.
6. Registre cada item no `itens.json` da seção. Use o nome do arquivo exatamente como gravado no disco. `oculto: true` esconde o card das listas gerais, não restringe acesso à URL. `embreve: true` deixa o card não clicável. `data-ids` pode mostrar itens ocultos explicitamente; utilize apenas quando apropriado.
7. Adicione um card no `index.html` do portal seguindo o comentário de nova campanha. Não altere os arquivos compartilhados para criar uma identidade visual específica.

## Registro de exemplo

```json
{
  "id": "npc-01",
  "grupo": "aliados",
  "meta": "NPC",
  "titulo": "Nome",
  "texto": "Apresentação pública curta.",
  "href": "npc01.html",
  "imagem": "../assets/npcs/npc01.png",
  "oculto": false
}
```

Os modelos de raiz também podem ser abertos diretamente. Ao copiá-los para uma seção, ajuste os caminhos conforme o comentário no arquivo. Prefira copiar os exemplos já localizados nas seções. O spoiler deve conter apenas informações ainda não reveladas aos jogadores. É ocultação visual, não controle de acesso.

Para testar localmente, execute `python -m http.server 8000` na raiz do projeto e abra `http://localhost:8000/`. Os grids JSON dependem de HTTP; abrir por `file://` pode bloquear o fetch.
