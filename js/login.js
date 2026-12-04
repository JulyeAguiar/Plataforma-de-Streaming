
const formulario = document.getElementById("form-login");
const erro = document.getElementById("erro");

formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const email = document.getElementById("email").value.toLowerCase();
    const senha = document.getElementById("senha").value;

    // Recupera os dados cadastrados
    const emailSalvo = localStorage.getItem("email");
    const senhaSalva = localStorage.getItem("senha");

    // Verifica se existe uma conta cadastrada
    if (emailSalvo === null || senhaSalva === null) {
        erro.textContent = "Nenhuma conta cadastrada neste navegador.";
    }

    // Verifica se o e-mail e a senha estão corretos
    else if (email === emailSalvo && senha === senhaSalva) {

        localStorage.setItem("logado", "sim");

        window.location.href = "catalogo.html";

    } else {
        erro.textContent = "E-mail ou senha incorretos.";
    }
});
