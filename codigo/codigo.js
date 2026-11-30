// CAMPOS DO CÓDIGO
const campos = document.querySelectorAll(".codigo");
const formulario = document.getElementById("formCodigo");
const mensagem = document.getElementById("mensagem");

// AVANÇAR AUTOMATICAMENTE ENTRE OS CAMPOS
campos.forEach((campo, index) => {

    campo.addEventListener("input", function() {

        campo.value = campo.value.replace(/\D/g, "").slice(0, 1);

        if (campo.value !== "" && index < campos.length - 1) {
            campos[index + 1].focus();
        }

    });

    // VOLTAR AO CAMPO ANTERIOR
    campo.addEventListener("keydown", function(event) {

        if (event.key === "Backspace" && campo.value === "" && index > 0) {
            campos[index - 1].focus();
        }

    });

});

// PERMITIR COLAR OS CINCO NÚMEROS
campos[0].addEventListener("paste", function(event) {

    event.preventDefault();

    const texto = event.clipboardData
        .getData("text")
        .replace(/\D/g, "")
        .slice(0, 5);

    texto.split("").forEach((numero, index) => {
        campos[index].value = numero;
    });

    if (texto.length > 0) {
        campos[Math.min(texto.length, 4)].focus();
    }

});

// CONFIRMAR CÓDIGO
formulario.addEventListener("submit", function(event) {

    event.preventDefault();

    const codigoDigitado = Array.from(campos)
        .map(campo => campo.value)
        .join("");

    // VERIFICAR SE OS CINCO DÍGITOS FORAM PREENCHIDOS
    if (codigoDigitado.length !== 5) {

        mensagem.style.color = "red";
        mensagem.textContent = "Digite os cinco números do código.";

        return;
    }

    // REDIRECIONAR PARA REDEFINIR SENHA NA PASTA ../redefinir/
    window.location.href = "../redefinir/redefinir.html";

});