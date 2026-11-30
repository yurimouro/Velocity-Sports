
const formLogin = document.getElementById("formLogin");
const usuario = document.getElementById("usuario");
const senha = document.getElementById("senha");
const mensagem = document.getElementById("mensagem");

// VERIFICAÇÃO DO LOGIN
formLogin.addEventListener("submit", function(event) {

    event.preventDefault();

    if (usuario.value.trim() === "" || senha.value.trim() === "") {

        mensagem.textContent = "Preencha todos os campos!";
        mensagem.style.color = "red";

    } else {

        mensagem.textContent = "Campos preenchidos!";
        mensagem.style.color = "green";

    }

});
