function exigirLogin() {
  if (localStorage.getItem("logado") !== "sim") {
    window.location.href = "login.html";
  }
}

function sair() {
  localStorage.removeItem("logado");
  window.location.href = "index.html";
}

// Procura um título pelo id. Devolve null se não achar.
function buscarFilme(id) {
  for (let i = 0; i < FILMES.length; i++) {
    if (FILMES[i].id === id) {
      return FILMES[i];
    }
  }
  return null;
}

//  Minha lista 

function pegarLista() {
  const texto = localStorage.getItem("lista");
  if (texto === null || texto === "") {
    return [];
  }
  return texto.split(",");
}

function estaNaLista(id) {
  return pegarLista().includes(id);
}

// Adiciona o título se ele não estiver na lista; remove se já estiver.
function alternarLista(id) {
  const lista = pegarLista();
  const posicao = lista.indexOf(id);
  if (posicao === -1) {
    lista.push(id);
  } else {
    lista.splice(posicao, 1);
  }
  localStorage.setItem("lista", lista.join(","));
}

// Cartão de título 
function criarCartao(f) {
  return `
    <article class="cartao">
      <a href="filme.html?id=${f.id}">
        <img src="img/posters/${f.id}.${EXTENSAO_POSTER}" alt="Pôster de ${f.t}" width="400" height="600">
      </a>
      <h3>${f.t}</h3>
      <p>${f.a} · ${f.g.join(", ")}</p>
    </article>
  `;
}
