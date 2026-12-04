// Página de um título. 

exigirLogin();

const id = window.location.search.replace("?id=", "");
const filme = buscarFilme(id);

if (filme === null) {
  window.location.href = "catalogo.html";
} else {
  document.title = filme.t + " – Zênite";
  document.getElementById("f-poster").src = "img/posters/" + filme.id + "." + EXTENSAO_POSTER;
  document.getElementById("f-poster").alt = "Pôster de " + filme.t;
  document.getElementById("f-titulo").textContent = filme.t;

  // Duração de filmes (0 para séries)
  const duracao = filme.min > 0 ? " · " + filme.min + " min" : "";
  document.getElementById("f-meta").textContent = filme.a + " · " + filme.tipo + duracao;

  document.getElementById("f-generos").textContent = filme.g.join(", ");
  document.getElementById("f-sinopse").textContent = filme.s;
  document.getElementById("f-dir").textContent = filme.dir;
  document.getElementById("f-elenco").textContent = filme.el;

  // Botão "Minha lista"
  const botaoLista = document.getElementById("btn-lista");

  function atualizarBotao() {
    if (estaNaLista(filme.id)) {
      botaoLista.textContent = "✓ Na minha lista";
    } else {
      botaoLista.textContent = "+ Minha lista";
    }
  }

  botaoLista.addEventListener("click", function () {
    alternarLista(filme.id);
    atualizarBotao();
  });
  atualizarBotao();

  // Botão "Assistir"
  document.getElementById("btn-assistir").addEventListener("click", function () {
    alert("Reprodução simulada de " + filme.t + ". Este é um projeto acadêmico.");
  });
}
