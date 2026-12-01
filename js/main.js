/* CAMPANHAS DO PERO — JS compartilhado (substitui main.js + navigation.js)
   - monta cabeçalho, menu e rodapé a partir de window.CAMPANHA (definido em <campanha>/campanha.js)
   - preenche [data-campanha="nome|slogan|status"] e [data-secoes]
   - tema claro/escuro, menu mobile, botão de spoiler, grids a partir de JSON e ano atual */
(() => {
    const $ = (seletor) => document.querySelector(seletor);
    const montar = (seletor, html) => { const el = $(seletor); if (el) el.innerHTML = html; };
    const ano = new Date().getFullYear();

    /* tema */
    const aplicarTema = (claro) => document.body.classList.toggle("light-theme", claro);
    try { aplicarTema(localStorage.getItem("tema") === "claro"); } catch { aplicarTema(false); }

    /* campanha */
    const C = window.CAMPANHA;
    if (C) {
        // [rótulo, caminho, descrição]. Caminho terminado em "/" = pasta (abre o index.html dela).
        // Só itens com descrição viram card no "Explorar campanha".
        const MENU_PADRAO = [
            ["Início", "index.html"],
            ["Conhecimento", "conhecimento/", "Informações gerais da campanha, como resumo, status e personagens."],
            ["Sessões", "sessoes/", "Registro cronológico das sessões e acontecimentos da campanha."],
            ["NPCs", "npcs/", "NPCs e figuras importantes."],
            ["Personagens", "personagens/", "Personagens dos jogadores e suas histórias."],
            ["Locais", "locais/", "Regiões, cidades, masmorras e outros locais."],
            ["Facções", "faccoes/", "Organizações, grupos, alianças e inimigos."],
            ["Criaturas", "criaturas/", "Criaturas encontradas, catalogadas ou relevantes para a campanha."],
            ["Capítulos", "ch/", "Capítulos da campanha."],
            ["Regras", "regras/", "Regras especiais, sistemas e informações utilizadas na campanha."]
        ];

        const todas = new URL("../index.html", C.raiz).href;   // página inicial com todas as campanhas

        const aqui = location.pathname.replace(/\/$/, "/index.html");
        const menu = (C.menu || MENU_PADRAO).map(([nome, caminho, desc]) => {
            const url = new URL(caminho, C.raiz);
            const pasta = caminho.endsWith("/");
            return {
                nome, desc,
                href: pasta ? url.href + "index.html" : url.href,
                // seção fica ativa em qualquer página dentro da pasta dela
                ativo: pasta ? aqui.startsWith(url.pathname) : aqui === url.pathname
            };
        });

        const links = menu.map((l) =>
            `<a href="${l.href}"${l.ativo ? ' class="ativo" aria-current="page"' : ""}>${l.nome}</a>`).join("");

        montar("[data-site-header]", `
            <div class="container header-content">
                <a href="${C.raiz}index.html" class="site-logo">${C.abreviacao || C.nome}</a>
                <nav class="main-nav" data-menu aria-label="Navegação da campanha">${links}</nav>
                <div class="header-acoes">
                    <a href="${todas}" class="btn btn-pequeno">Campanhas</a>
                    <button type="button" class="btn btn-pequeno" data-tema-toggle aria-label="Alternar tema">◐</button>
                    <button type="button" class="btn btn-pequeno menu-toggle" data-menu-toggle aria-expanded="false" aria-label="Abrir menu de seções">☰</button>
                </div>
            </div>`);

        montar("[data-site-footer]", `
            <div class="container">
                <div class="footer-content">
                    <div><h3>${C.nome}</h3><p>${C.slogan || ""}</p></div>
                    <div><h3>Campanhas do Pero</h3><p><a href="${todas}">Todas as campanhas</a></p></div>
                </div>
                <div class="footer-bottom"><p>© ${ano} ${C.nome}.</p></div>
            </div>`);

        montar("[data-secoes]", menu.filter((l) => l.desc).map((l) => `
            <a class="card" href="${l.href}">
                <div class="card-corpo">
                    <h3 class="card-titulo">${l.nome}</h3>
                    <p class="card-texto">${l.desc}</p>
                    <span class="card-link">Ver ${l.nome.toLowerCase()}</span>
                </div>
            </a>`).join(""));

        document.querySelectorAll("[data-campanha]").forEach((el) => { el.textContent = C[el.dataset.campanha] ?? ""; });
        document.title = document.title ? `${document.title} · ${C.nome}` : C.nome;
    }

    /* menu mobile */
    const botao = $("[data-menu-toggle]");
    const nav = $("[data-menu]");
    if (botao && nav) {
        const definir = (aberto) => {
            nav.classList.toggle("menu-aberto", aberto);
            botao.setAttribute("aria-expanded", String(aberto));
        };
        botao.addEventListener("click", () => definir(!nav.classList.contains("menu-aberto")));
        nav.addEventListener("click", (e) => { if (e.target.closest("a")) definir(false); });
        document.addEventListener("keydown", (e) => { if (e.key === "Escape") definir(false); });
    }

    /* alternar tema */
    document.querySelectorAll("[data-tema-toggle]").forEach(el => el.setAttribute("aria-pressed", String(document.body.classList.contains("light-theme"))));
    document.querySelectorAll("[data-tema-toggle]").forEach((b) => b.addEventListener("click", () => {
        const claro = !document.body.classList.contains("light-theme");
        aplicarTema(claro);
        try { localStorage.setItem("tema", claro ? "claro" : "escuro"); } catch {}
        document.querySelectorAll("[data-tema-toggle]").forEach(el => el.setAttribute("aria-pressed", String(claro)));
    }));

    /* spoiler do mestre: <button class="btn-spoiler" aria-controls="id"> mostra/oculta o elemento com esse id */
    document.querySelectorAll(".btn-spoiler").forEach((b) => {
        const alvo = document.getElementById(b.getAttribute("aria-controls"));
        if (!alvo) return;
        b.addEventListener("click", () => {
            const abrir = alvo.hidden;
            alvo.hidden = !abrir;
            b.setAttribute("aria-expanded", String(abrir));
            b.textContent = abrir ? "Ocultar spoiler" : "SPOILER";
        });
    });

    /* grids automáticos: <div class="grid" data-grid="itens.json"> monta os cards a partir de um JSON.
       Caminhos "href" e "imagem" do JSON são relativos à pasta do próprio JSON (funciona de qualquer página).
       Filtros opcionais, no próprio div:
         data-ids="jorlan,ilvara"  → só esses itens, nessa ordem (ignora "oculto")
         data-grupo="drow"         → só os itens com "grupo": "drow"
         data-ocultos="true"       → inclui também os itens com "oculto": true (junto com data-grupo)
         data-imagem-padrao="..."  → imagem usada quando o item não tem "imagem" (relativa à página) */
    const esc = (t = "") => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

    const selecionar = (itens, d) => {
        const ids = (d.ids || "").split(",").map((x) => x.trim()).filter(Boolean);
        if (ids.length) return ids.map((id) => itens.find((i) => i.id === id)).filter(Boolean);
        const verOcultos = d.ocultos === "true";
        return itens.filter((i) => (verOcultos || !i.oculto) && (!d.grupo || i.grupo === d.grupo));
    };

    document.querySelectorAll("[data-grid]").forEach(async (grid) => {
        try {
            const base = new URL(grid.dataset.grid, location.href);
            const resp = await fetch(base);
            if (!resp.ok) throw new Error(`${resp.status} ao ler ${grid.dataset.grid}`);
            const todos = await resp.json();
            const itens = selecionar(todos, grid.dataset);
            if (!itens.length) {
                grid.innerHTML = '<p class="estado-vazio">Nenhum registro disponível nesta seção.</p>';
                if (!grid.dataset.ids && !grid.dataset.grupo) document.querySelectorAll("[data-total]").forEach(el => el.textContent = "0");
                return;
            }

            const rel = (caminho) => (caminho ? new URL(caminho, base).href : "");
            const padrao = grid.dataset.imagemPadrao ? new URL(grid.dataset.imagemPadrao, location.href).href : "";
            const classeImg = grid.dataset.imagemClasse || "card-imagem-quadrada";

            grid.innerHTML = itens.map((i) => {
                const src = rel(i.imagem) || padrao;
                const img = src
                    ? `<img class="card-imagem ${esc(classeImg)}" src="${esc(src)}" data-fb="${esc(padrao)}" alt="" loading="lazy">`
                    : "";
                const corpo = `
                    ${img}
                    <div class="card-corpo">
                        ${i.meta ? `<span class="card-meta">${esc(i.meta)}</span>` : ""}
                        <h3 class="card-titulo">${esc(i.titulo)}</h3>
                        ${i.texto ? `<p class="card-texto">${esc(i.texto)}</p>` : ""}
                    </div>`;
                return i.embreve || !i.href
                    ? `<div class="card card-em-breve">${corpo}</div>`
                    : `<a href="${esc(rel(i.href))}" class="card">${corpo}</a>`;
            }).join("");

            // imagem quebrada: tenta a padrão uma vez; se também falhar, remove
            grid.querySelectorAll("img[data-fb]").forEach((img) => {
                img.addEventListener("error", () => {
                    if (img.dataset.fb && !img.dataset.tentou) { img.dataset.tentou = "1"; img.src = img.dataset.fb; }
                    else img.remove();
                });
            });

            // contador "N registrados": só em grids sem filtro
            if (!grid.dataset.ids && !grid.dataset.grupo) {
                const registrados = itens.filter((i) => !i.embreve && i.href).length;
                document.querySelectorAll("[data-total]").forEach((el) => { el.textContent = registrados; });
            }
        } catch (erro) {
            console.error("Grid automático falhou:", erro);
            grid.innerHTML = '<p class="card-texto">Não foi possível carregar a lista.</p>';
        }
    });

    /* ano atual */
    document.querySelectorAll("[data-ano-atual]").forEach((el) => { el.textContent = ano; });
})();