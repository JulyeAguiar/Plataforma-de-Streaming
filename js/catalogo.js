// Catálogo: 
exigirLogin();

const campoBusca = document.getElementById("busca");
const campoGenero = document.getElementById("genero");
const campoTipo = document.getElementById("tipo");
const resultado = document.getElementById("resultado");
const contagem = document.getElementById("contagem");

// Destaque do dia
const hoje = new Date();
const destaque = FILMES[hoje.getDate() % FILMES.length];

document.getElementById("d-titulo").textContent = destaque.t;
document.getElementById("d-meta").textContent = destaque.a + " · " + destaque.tipo + " · " + destaque.g.join(", ");
document.getElementById("d-sinopse").textContent = destaque.s;
document.getElementById("d-ver").href = "filme.html?id=" + destaque.id;
document.getElementById("d-poster").src = "img/posters/" + destaque.id + "." + EXTENSAO_POSTER;
document.getElementById("d-poster").alt = "Pôster de " + destaque.t;

// Lista filtrada
function mostrarFilmes() {
  const busca = campoBusca.value.toLowerCase();
  const genero = campoGenero.value;
  const tipo = campoTipo.value;

  let html = "";
  let total = 0;

  for (let i = 0; i < FILMES.length; i++) {
    const f = FILMES[i];
    const texto = (f.t + " " + f.dir + " " + f.el).toLowerCase();

    const bateTexto = texto.includes(busca);
    const bateGenero = genero === "" || f.g.includes(genero);
    const bateTipo = tipo === "" || f.tipo === tipo;

    if (bateTexto && bateGenero && bateTipo) {
      html += criarCartao(f);
      total++;
    }
  }

  if (total === 0) {
    resultado.innerHTML = "<p>Nada encontrado. Tente outro título, ator, diretor ou gênero.</p>";
  } else {
    resultado.innerHTML = html;
  }
  contagem.textContent = total + " título(s) encontrado(s)";
}

// Eventos 
campoBusca.addEventListener("input", mostrarFilmes);
campoGenero.addEventListener("change", mostrarFilmes);
campoTipo.addEventListener("change", mostrarFilmes);

mostrarFilmes();
