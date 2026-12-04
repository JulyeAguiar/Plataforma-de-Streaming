// Exibição (e remoção) dos títulos salvos

exigirLogin();

const area = document.getElementById("area");
const contagem = document.getElementById("contagem");

function mostrarLista() {
  const ids = pegarLista();
  let html = "";
  let total = 0;

  for (let i = 0; i < ids.length; i++) {
    const f = buscarFilme(ids[i]);
    if (f !== null) {
      html += `
        <div class="item-lista">
          ${criarCartao(f)}
          <button class="botao botao-claro" onclick="removerDaLista('${f.id}')">Remover</button>
        </div>
      `;
      total++;
    }
  }

  if (total === 0) {
    area.innerHTML = '<p>Sua lista está vazia. <a href="catalogo.html">Explore o catálogo</a> e use o botão "+ Minha lista".</p>';
    contagem.textContent = "";
  } else {
    area.innerHTML = html;
    contagem.textContent = total + " título(s) salvo(s).";
  }
}

function removerDaLista(id) {
  alternarLista(id);
  mostrarLista();
}

mostrarLista();
