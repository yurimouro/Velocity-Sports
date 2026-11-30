// LISTA DAS 4 IMAGENS NA ORDEM SOLICITADA (PASTA ../img/)
const imagensProduto = [
    "../img/chuteira4%201.png",
    "../img/chuteira3%203.png",
    "../img/chuteira1%202.png",
    "../img/chuteira2%202.png"
];

const fotoPrincipal = document.getElementById("fotoPrincipal");
const botoesMiniatura = document.querySelectorAll(".miniatura");

let indiceAtual = 0;
let intervaloCarrossel = null;

// FUNÇÃO PARA ATUALIZAR A IMAGEM PRINCIPAL E A MINIATURA ATIVA
function mostrarImagem(indice) {
    indiceAtual = indice;
    fotoPrincipal.src = imagensProduto[indiceAtual];

    botoesMiniatura.forEach((btn, i) => {
        btn.classList.toggle("ativa", i === indiceAtual);
    });
}

// AVANÇA AUTOMATICAMENTE A CADA 5 SEGUNDOS
function iniciarCarrossel() {
    clearInterval(intervaloCarrossel);
    intervaloCarrossel = setInterval(() => {
        const proximo = (indiceAtual + 1) % imagensProduto.length;
        mostrarImagem(proximo);
    }, 5000);
}

// CLIQUE NAS MINIATURAS ALTERA A IMAGEM PRINCIPAL E REINICIA OS 5s
botoesMiniatura.forEach((botao) => {
    botao.addEventListener("click", () => {
        const novoIndice = Number(botao.dataset.index);
        mostrarImagem(novoIndice);
        iniciarCarrossel();
    });
});

// INICIA O CARROSSEL AO CARREGAR A PÁGINA
iniciarCarrossel();


// SELEÇÃO DE TAMANHOS (37 AO 44 - COM 40 SELECIONADO POR PADRÃO)
const botoesTamanho = document.querySelectorAll(".btn-tamanho");
let tamanhoSelecionado = "40";

botoesTamanho.forEach((btn) => {
    btn.addEventListener("click", () => {
        botoesTamanho.forEach(b => b.classList.remove("ativo"));
        btn.classList.add("ativo");
        tamanhoSelecionado = btn.dataset.tamanho;
    });
});


// ADICIONAR AO CARRINHO (INTEGRADO COM LOCALSTORAGE)
const btnAdicionarCarrinho = document.getElementById("btnAdicionarCarrinho");
const feedbackProduto = document.getElementById("feedbackProduto");

btnAdicionarCarrinho.addEventListener("click", () => {
    const carrinho = JSON.parse(localStorage.getItem("carrinhoVelocity")) || [];

    const item = {
        nome: `Chuteira Nike Phantom Azul (${tamanhoSelecionado})`,
        preco: 449.99,
        imagem: imagensProduto[0],
        tamanho: tamanhoSelecionado,
        quantidade: 1
    };

    const existente = carrinho.find(p => p.nome === item.nome);
    if (existente) {
        existente.quantidade += 1;
    } else {
        carrinho.push(item);
    }

    localStorage.setItem("carrinhoVelocity", JSON.stringify(carrinho));
    feedbackProduto.textContent = `Chuteira Nike Phantom Azul (${tamanhoSelecionado}) adicionada ao carrinho!`;
});


// SALVAR COMO FAVORITOS
const btnSalvarFavorito = document.getElementById("btnSalvarFavorito");
const iconeFav = document.getElementById("iconeFav");

btnSalvarFavorito.addEventListener("click", () => {
    const salvo = btnSalvarFavorito.classList.toggle("salvo");
    iconeFav.textContent = salvo ? "♥" : "♡";
    feedbackProduto.textContent = salvo
        ? "Produto salvo nos favoritos!"
        : "Produto removido dos favoritos.";
});


// CALCULAR FRETE
const formFrete = document.getElementById("formFrete");
const inputCep = document.getElementById("inputCep");
const resultadoFrete = document.getElementById("resultadoFrete");

inputCep.addEventListener("input", () => {
    let valor = inputCep.value.replace(/\D/g, "").slice(0, 8);
    if (valor.length > 5) {
        valor = valor.slice(0, 5) + "-" + valor.slice(5);
    }
    inputCep.value = valor;
});

formFrete.addEventListener("submit", (event) => {
    event.preventDefault();
    const cepLimpo = inputCep.value.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
        resultadoFrete.style.color = "red";
        resultadoFrete.textContent = "Digite um CEP válido com 8 números.";
        return;
    }

    resultadoFrete.style.color = "#0062e6";
    resultadoFrete.textContent = "Frete Grátis • Entrega estimada em 3 a 5 dias úteis.";
});


// ABRIR/FECHAR AVALIAÇÕES
const btnAvaliacoes = document.getElementById("btnAvaliacoes");
const conteudoAvaliacoes = document.getElementById("conteudoAvaliacoes");

btnAvaliacoes.addEventListener("click", () => {
    conteudoAvaliacoes.classList.toggle("aberto");
});
