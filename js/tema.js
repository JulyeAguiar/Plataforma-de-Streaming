const botaoTema = document.getElementById("botao-tema");
const temaSalvo = localStorage.getItem("tema");


if (temaSalvo === "claro") {
    document.body.classList.add("tema-claro");
    botaoTema.textContent = "🌙";
    botaoTema.setAttribute("aria-label", "Ativar modo noturno");
    botaoTema.title = "Ativar modo noturno";
}


botaoTema.addEventListener("click", function () {
    document.body.classList.toggle("tema-claro");

    if (document.body.classList.contains("tema-claro")) {
        botaoTema.textContent = "🌙";
        botaoTema.setAttribute("aria-label", "Ativar modo noturno");
        botaoTema.title = "Ativar modo noturno";
        localStorage.setItem("tema", "claro");
    } else {
        botaoTema.textContent = "☀️";
        botaoTema.setAttribute("aria-label", "Ativar modo claro");
        botaoTema.title = "Ativar modo claro";
        localStorage.setItem("tema", "escuro");
    }
});
