const formulario = document.getElementById("form-cadastro");
const aviso = document.getElementById("aviso");
const erro = document.getElementById("erro");

// Validação/verificação de email
const emailSalvo = localStorage.getItem("email");
if (emailSalvo !== null) {
  aviso.textContent = "Já existe uma conta neste navegador (" + emailSalvo + "). Se criar outra, ela será substituída.";
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); 

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const senha = document.getElementById("senha").value;
  const confirmar = document.getElementById("confirmar").value;

  if (senha !== confirmar) {
    erro.textContent = "As senhas não são iguais.";
  } else {
    localStorage.setItem("nome", nome);
    localStorage.setItem("email", email.toLowerCase());
    localStorage.setItem("nascimento", document.getElementById("nascimento").value);
    localStorage.setItem("senha", senha);
    window.location.href = "login.html";
  }
});
