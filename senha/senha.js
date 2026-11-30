const inputs = document.querySelectorAll('.codigo');
const form = document.getElementById('formCodigo');
const mensagem = document.getElementById('mensagem');

// Avança e volta automaticamente entre os 5 dígitos
inputs.forEach((input, index) => {
    input.addEventListener('input', (e) => {
        e.target.value = e.target.value.replace(/\D/g, '');
        if (e.target.value && index < inputs.length - 1) {
            inputs[index + 1].focus();
        }
    });

    input.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !input.value && index > 0) {
            inputs[index - 1].focus();
        }
    });
});

// Valida e redireciona para redefinir senha
form.addEventListener('submit', (e) => {
    e.preventDefault();

    const codigoDigitado = Array.from(inputs).map(inp => inp.value).join('');

    if (codigoDigitado.length < 5) {
        mensagem.style.color = '#dc2626';
        mensagem.textContent = 'Por favor, preencha os 5 dígitos do código.';
        return;
    }

    mensagem.style.color = '#16a34a';
    mensagem.textContent = 'Código confirmado! Redirecionando...';

    setTimeout(() => {
        window.location.href = '../redefinir/redefinir.html';
    }, 800);
});