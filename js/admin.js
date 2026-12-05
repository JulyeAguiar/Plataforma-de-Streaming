const CHAVE = "usuarios"; // única chave do Local Storage

const formulario = document.getElementById("form-admin");
const campoNome = document.getElementById("nome");
const campoEmail = document.getElementById("email");
const campoPesquisa = document.getElementById("pesquisa");
const lista = document.getElementById("lista");

function pegarUsuarios() {
  const texto = localStorage.getItem(CHAVE);
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

function salvarUsuarios(usuarios) {
  localStorage.setItem(CHAVE, JSON.stringify(usuarios));
}

// Mostra a lista (já filtrada pela pesquisa)
function mostrarUsuarios() {
  const termo = campoPesquisa.value.toLowerCase();
  const usuarios = pegarUsuarios();
  lista.innerHTML = "";

  for (let i = 0; i < usuarios.length; i++) {
    const u = usuarios[i];
    const texto = (u.nome + " " + u.email).toLowerCase();

    if (texto.includes(termo)) {
      const item = document.createElement("li");
      item.textContent = u.data + " | " + u.nome + " | " + u.email + " ";

      const botao = document.createElement("button");
      botao.type = "button";
      botao.className = "botao botao-claro";
      botao.textContent = "Excluir";
      botao.addEventListener("click", function () {
        excluirUsuario(u.id);
      });

      item.appendChild(botao);
      lista.appendChild(item);
    }
  }
}

// Incluir na lista e no Local Storage
function cadastrarUsuario(evento) {
  evento.preventDefault();

  const usuarios = pegarUsuarios();
  usuarios.push({
    id: Date.now(),
    data: new Date().toLocaleString("pt-BR"),
    nome: campoNome.value,
    email: campoEmail.value
  });
  salvarUsuarios(usuarios);

  formulario.reset();
  mostrarUsuarios();
}

// Excluir um item
function excluirUsuario(id) {
  const usuarios = pegarUsuarios().filter(function (u) {
    return u.id !== id;
  });
  salvarUsuarios(usuarios);
  mostrarUsuarios();
}

// Excluir todos
function excluirTodos() {
  localStorage.removeItem(CHAVE);
  mostrarUsuarios();
}

// Limpar campos
function limparCampos() {
  formulario.reset();
}

formulario.addEventListener("submit", cadastrarUsuario);
document.getElementById("limpar").addEventListener("click", limparCampos);
document.getElementById("excluir-todos").addEventListener("click", excluirTodos);
campoPesquisa.addEventListener("input", mostrarUsuarios);

mostrarUsuarios();