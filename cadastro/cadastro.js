
const formulario = document.getElementById("formCadastro");

const email = document.getElementById("email");
const cpf = document.getElementById("cpf");
const senha = document.getElementById("senha");

const mensagem = document.getElementById("mensagem");


// MÁSCARA DO CPF

cpf.addEventListener("input", function () {

    let valor = cpf.value.replace(/\D/g, "");

    valor = valor.substring(0, 11);

    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d)/, "$1.$2");
    valor = valor.replace(/(\d{3})(\d{1,2})$/, "$1-$2");

    cpf.value = valor;

});


// VERIFICAÇÃO DO CPF

function validarCPF(valor) {

    let numero = valor.replace(/\D/g, "");

    if (numero.length !== 11 || /^(\d)\1+$/.test(numero)) {
        return false;
    }

    let soma = 0;

    for (let i = 0; i < 9; i++) {
        soma += Number(numero[i]) * (10 - i);
    }

    let primeiro = (soma * 10) % 11;

    if (primeiro === 10) primeiro = 0;

    if (primeiro !== Number(numero[9])) {
        return false;
    }

    soma = 0;

    for (let i = 0; i < 10; i++) {
        soma += Number(numero[i]) * (11 - i);
    }

    let segundo = (soma * 10) % 11;

    if (segundo === 10) segundo = 0;

    return segundo === Number(numero[10]);

}


// REQUISITOS DA SENHA

senha.addEventListener("input", function () {

    const valor = senha.value;

    const regras = {
        tamanho: valor.length >= 8,
        maiuscula: /[A-Z]/.test(valor),
        numero: /[0-9]/.test(valor),
        especial: /[^A-Za-z0-9]/.test(valor)
    };

    for (const regra in regras) {

        const elemento = document.querySelector(
            `[data-regra="${regra}"]`
        );

        elemento.classList.toggle("cumprido", regras[regra]);

    }

});


// ENVIO DO CADASTRO

formulario.addEventListener("submit", function (event) {

    event.preventDefault();

    mensagem.textContent = "";

    if (!validarCPF(cpf.value)) {

        mensagem.textContent = "Digite um CPF válido.";
        return;

    }

    const senhaValida =
        senha.value.length >= 8 &&
        /[A-Z]/.test(senha.value) &&
        /[0-9]/.test(senha.value) &&
        /[^A-Za-z0-9]/.test(senha.value);

    if (!senhaValida) {

        mensagem.textContent = "Sua senha não atende aos requisitos.";
        return;

    }

    mensagem.textContent = "Cadastro validado com sucesso!";

});
