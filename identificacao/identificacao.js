document.addEventListener('DOMContentLoaded', () => {
  // Máscaras de entrada (CPF, Telefone e CEP)
  const cpfInput = document.getElementById('cpf');
  const phoneInput = document.getElementById('phone');
  const cepInput = document.getElementById('cep');

  cpfInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d)/, '$1.$2');
    v = v.replace(/(\d{3})(\d{1,2})$/, '$1-$2');
    e.target.value = v;
  });

  phoneInput.addEventListener('input', (e) => {
    let v = e.target.value.replace(/\D/g, '').slice(0, 11);
    if (v.length > 2) {
      v = `(${v.slice(0, 2)}) ${v.slice(2)}`;
    }
    if (v.length > 10) {
      v = `${v.slice(0, 10)}-${v.slice(10)}`;
    }
    e.target.value = v;
  });

  // Busca automática de endereço pelo CEP (ViaCEP)
  const streetInput = document.getElementById('street');
  const neighborhoodInput = document.getElementById('neighborhood');
  const cityInput = document.getElementById('city');
  const ufSelect = document.getElementById('uf');

  ufSelect.addEventListener('change', () => {
    ufSelect.classList.add('has-value');
  });

  cepInput.addEventListener('input', async (e) => {
    let digits = e.target.value.replace(/\D/g, '').slice(0, 8);
    if (digits.length > 5) {
      e.target.value = `${digits.slice(0, 5)}-${digits.slice(5)}`;
    } else {
      e.target.value = digits;
    }

    if (digits.length === 8) {
      try {
        const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`);
        const data = await response.json();
        if (!data.erro) {
          if (data.logradouro) streetInput.value = data.logradouro;
          if (data.bairro) neighborhoodInput.value = data.bairro;
          if (data.localidade) cityInput.value = data.localidade;
          if (data.uf) {
            ufSelect.value = data.uf;
            ufSelect.classList.add('has-value');
          }
        }
      } catch (err) {
        // Ignora erro de rede caso esteja offline
      }
    }
  });

  // Seleção de Tipo de Endereço (Casa / Trabalho)
  const typeButtons = document.querySelectorAll('.type-btn');
  const addressTypeInput = document.getElementById('addressType');

  typeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      typeButtons.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      addressTypeInput.value = btn.dataset.type;
    });
  });

  // Carrega o produto/pedido salvo do carrinho ou da home
  const savedOrderRaw = localStorage.getItem('pedidoAtual');
  const savedProductRaw = localStorage.getItem('produtoSelecionado');
  const savedOrder = savedOrderRaw ? JSON.parse(savedOrderRaw) : null;
  const savedProduct = savedProductRaw ? JSON.parse(savedProductRaw) : null;

  let productName = 'Chinelo Adilette Shower';
  let productImage = '../img/chinelo1.jpg%201.png';
  let quantity = 1;
  let baseCardPrice = 109.90;
  let basePixPrice = 102.90;
  let couponDiscount = 0;

  if (savedOrder) {
    productName = savedOrder.nome || productName;
    if (
      productName.toLowerCase().includes('chinelo') ||
      (savedOrder.imagem && savedOrder.imagem.includes('chinelinho'))
    ) {
      productImage = '../img/chinelo1.jpg%201.png';
    } else {
      productImage = savedOrder.imagem || productImage;
    }
    quantity = Number(savedOrder.quantidade) || 1;
    couponDiscount = Number(savedOrder.couponDiscount) || 0;
    // Valor base dos produtos (sem o frete desta etapa, pois o usuário escolhe aqui)
    baseCardPrice = Math.max(0, (Number(savedOrder.subtotalCard) || 109.90) - couponDiscount);
    basePixPrice = Math.max(0, baseCardPrice - (Number(savedOrder.totalPixDiscount) || 7.00));
  } else if (savedProduct) {
    productName = savedProduct.nome || productName;
    if (
      productName.toLowerCase().includes('chinelo') ||
      (savedProduct.imagem && savedProduct.imagem.includes('chinelinho'))
    ) {
      productImage = '../img/chinelo1.jpg%201.png';
    } else {
      productImage = savedProduct.imagem || productImage;
    }
    quantity = Number(savedProduct.quantidade) || 1;
    baseCardPrice = Number(savedProduct.preco) * quantity;
    basePixPrice = Number((baseCardPrice * 0.935).toFixed(2));
  }

  // Preenche imagem e nome do produto no Resumo do Pedido
  const summaryThumbImg = document.querySelector('.summary-product .product-thumb img');
  const summaryProductName = document.querySelector('.summary-product .product-name');

  if (summaryThumbImg) {
    summaryThumbImg.style.display = '';
    summaryThumbImg.src = productImage;
    summaryThumbImg.alt = productName;
  }
  if (summaryProductName) {
    summaryProductName.textContent = quantity > 1 ? `${productName} (${quantity}x)` : productName;
  }

  // Atualização dinâmica do Método de Entrega e Resumo do Pedido
  const deliveryRadios = document.querySelectorAll('input[name="deliveryMethod"]');
  const deliveryCards = document.querySelectorAll('.delivery-card');
  const summaryPix = document.getElementById('summaryPix');
  const summaryCard = document.getElementById('summaryCard');
  const summarySubtotal = document.getElementById('summarySubtotal');
  const summaryShippingLabel = document.getElementById('summaryShippingLabel');

  function formatMoney(value) {
    return value.toFixed(2).replace('.', ',');
  }

  function updateSummary() {
    const checkedRadio = document.querySelector('input[name="deliveryMethod"]:checked');
    const shippingPrice = checkedRadio ? (parseFloat(checkedRadio.dataset.price) || 0) : 0;
    const shippingLabel = checkedRadio ? checkedRadio.dataset.label : 'Frete Padrão';

    const totalPix = basePixPrice + shippingPrice;
    const totalCard = baseCardPrice + shippingPrice;

    summaryPix.textContent = `R$ ${formatMoney(totalPix)} no Pix`;
    summaryCard.textContent = `R$ ${formatMoney(totalCard)} no Cartão`;
    summarySubtotal.textContent = formatMoney(baseCardPrice);
    summaryShippingLabel.textContent = shippingLabel;

    // Salva os totais atualizados para a página de pagamento
    const updatedOrder = {
      ...(savedOrder || {}),
      nome: productName,
      imagem: productImage,
      quantidade: quantity,
      subtotalCard: baseCardPrice + couponDiscount,
      couponDiscount: couponDiscount,
      shippingCost: shippingPrice,
      shippingLabel: shippingLabel,
      totalCard: totalCard,
      totalPix: totalPix
    };
    localStorage.setItem('pedidoAtual', JSON.stringify(updatedOrder));
  }

  // Inicializa o resumo ao carregar a página
  updateSummary();

  deliveryRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      deliveryCards.forEach((card) => card.classList.remove('selected'));
      radio.closest('.delivery-card').classList.add('selected');
      updateSummary();
    });
  });

  // Garante que o botão "Ir para pagamento" também salve antes de navegar
  const btnPayment = document.querySelector('.btn-payment');
  if (btnPayment) {
    btnPayment.addEventListener('click', () => {
      updateSummary();
      window.location.href = '../pagamento/pagamento.html';
    });
  }

  // Submissão do formulário -> Redireciona para pagamento.html
  const form = document.getElementById('identificationForm');
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    updateSummary();
    window.location.href = '../pagamento/pagamento.html';
  });
});