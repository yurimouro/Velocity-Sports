// FORMULÁRIO DE RECUPERAÇÃO
const formulario = document.getElementById("form-recuperar");
const email = document.getElementById("email");
const mensagem = document.getElementById("mensagem");

// QUANDO CLICAR EM CONTINUAR
formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    // VERIFICA SE O CAMPO ESTÁ VAZIO
    if (email.value.trim() === "") {
        mensagem.style.color = "red";
        mensagem.textContent = "Digite seu e-mail para continuar.";
        return;
    }

    // VERIFICA SE O E-MAIL É VÁLIDO
    if (!email.checkValidity()) {
        mensagem.style.color = "red";
        mensagem.textContent = "Digite um e-mail válido.";
        return;
    }

    // GUARDA O E-MAIL DIGITADO
    sessionStorage.setItem("emailRecuperacao", email.value.trim());

    // VAI PARA A PÁGINA DE CÓDIGO NA PASTA ../codigo/
    window.location.href = "../codigo/codigo.html";
});