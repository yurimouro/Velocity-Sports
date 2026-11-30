// FORMULÁRIO DE REDEFINIÇÃO DE SENHA
const formulario = document.getElementById("formSenha");

const novaSenha = document.getElementById("novaSenha");
const confirmarSenha = document.getElementById("confirmarSenha");

const mensagem = document.getElementById("mensagem");

// QUANDO CLICAR EM FAZER LOGIN
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    // VERIFICAR SE OS CAMPOS ESTÃO PREENCHIDOS
    if (
        novaSenha.value.trim() === "" ||
        confirmarSenha.value.trim() === ""
    ) {

        mensagem.style.color = "red";
        mensagem.textContent = "Preencha os dois campos.";

        return;
    }

    // VERIFICAR SE AS SENHAS SÃO IGUAIS
    if (novaSenha.value !== confirmarSenha.value) {

        mensagem.style.color = "red";
        mensagem.textContent = "As senhas não são iguais.";

        return;
    }

    // SALVA A NOVA SENHA NO LOCALSTORAGE
    localStorage.setItem("senhaUsuario", novaSenha.value);

    // IR PARA A PÁGINA DE LOGIN NA RAIZ DO PROJETO
    window.location.href = "../index.html";

});