document.addEventListener('DOMContentLoaded', () => {
  const methodBoxes = document.querySelectorAll('.method-box');

  const panelCartao = document.getElementById('panelCartao');
  const panelPix = document.getElementById('panelPix');
  const panelBoleto = document.getElementById('panelBoleto');
  const panelCarteira = document.getElementById('panelCarteira');

  const itemPriceSummary = document.getElementById('itemPriceSummary');
  const subtotalSummary = document.getElementById('subtotalSummary');
  const totalSummary = document.getElementById('totalSummary');
  const shippingSummaryEl = document.querySelector('.summary-line .free-shipping');

  const fakeQrContainer = document.getElementById('fakeQrContainer');
  let selectedMethod = 'cartao';

  function formatMoney(value) {
    return 'R$ ' + Number(value).toFixed(2).replace('.', ',');
  }

  // Carrega o pedido salvo nas etapas anteriores
  const savedOrderRaw = localStorage.getItem('pedidoAtual');
  const savedProductRaw = localStorage.getItem('produtoSelecionado');
  const savedOrder = savedOrderRaw ? JSON.parse(savedOrderRaw) : null;
  const savedProduct = savedProductRaw ? JSON.parse(savedProductRaw) : null;

  let productName = 'Chinelo Adillete Shower';
  let productImage = '../img/chinelo1.jpg%201.png';
  let quantity = 1;
  let shippingCost = 0;
  let totalCard = 109.90;
  let totalPix = 102.90;
  let itemCardValue = 109.90;
  let itemPixValue = 102.90;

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
    shippingCost = Number(savedOrder.shippingCost) || 0;
    totalCard = Number(savedOrder.totalCard) || 109.90;
    totalPix = Number(savedOrder.totalPix) || 102.90;
    itemCardValue = Math.max(0, totalCard - shippingCost);
    itemPixValue = Math.max(0, totalPix - shippingCost);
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
    itemCardValue = (Number(savedProduct.preco) || 109.90) * quantity;
    itemPixValue = Number((itemCardValue * 0.935).toFixed(2));
    totalCard = itemCardValue;
    totalPix = itemPixValue;
  }

  // Atualiza a exibição do produto e frete no card Resumo do Pedido
  const thumbImg = document.querySelector('.summary-product .product-thumb img');
  const productTitleEl = document.querySelector('.summary-product .product-meta > strong');
  const qtyLineEl = document.querySelector('.qty-price-line span');

  if (thumbImg) {
    thumbImg.style.display = '';
    thumbImg.src = productImage;
    thumbImg.alt = productName;
  }
  if (productTitleEl) {
    productTitleEl.textContent = productName;
  }
  if (qtyLineEl) {
    qtyLineEl.textContent = `Qtd: ${quantity}`;
  }
  if (shippingSummaryEl) {
    if (shippingCost > 0) {
      shippingSummaryEl.textContent = formatMoney(shippingCost);
      shippingSummaryEl.style.color = '#111827';
    } else {
      shippingSummaryEl.textContent = 'Grátis';
    }
  }

  function updatePaymentValues(method) {
    if (method === 'pix') {
      itemPriceSummary.textContent = formatMoney(itemPixValue);
      subtotalSummary.textContent = formatMoney(itemPixValue);
      totalSummary.textContent = formatMoney(totalPix);
    } else {
      itemPriceSummary.textContent = formatMoney(itemCardValue);
      subtotalSummary.textContent = formatMoney(itemCardValue);
      totalSummary.textContent = formatMoney(totalCard);
    }
  }

  // Inicializa os valores na abertura da página (Cartão selecionado por padrão)
  updatePaymentValues('cartao');

  // Gera uma matriz visual falsa de QR Code em SVG (não contém link nem pagamento real)
  function renderFakeQrCode() {
    const size = 21;
    let svg = `<svg viewBox="0 0 ${size} ${size}" width="160" height="160" shape-rendering="crispEdges" xmlns="http://www.w3.org/2000/svg">`;
    svg += `<rect width="${size}" height="${size}" fill="#ffffff"/>`;

    function isFinderZone(r, c) {
      return (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);
    }

    function drawFinder(startR, startC) {
      svg += `<rect x="${startC}" y="${startR}" width="7" height="7" fill="#111827"/>`;
      svg += `<rect x="${startC + 1}" y="${startR + 1}" width="5" height="5" fill="#ffffff"/>`;
      svg += `<rect x="${startC + 2}" y="${startR + 2}" width="3" height="3" fill="#111827"/>`;
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Padrão aleatório decorativo para simular módulos do QR Code
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        if (isFinderZone(r, c)) continue;
        if (Math.random() > 0.52) {
          svg += `<rect x="${c}" y="${r}" width="1" height="1" fill="#111827"/>`;
        }
      }
    }

    svg += `</svg>`;
    fakeQrContainer.innerHTML = svg;
  }

  // Alternância entre formas de pagamento
  methodBoxes.forEach((box) => {
    box.addEventListener('click', () => {
      methodBoxes.forEach((item) => item.classList.remove('active'));
      box.classList.add('active');

      selectedMethod = box.dataset.method;

      panelCartao.hidden = true;
      panelPix.hidden = true;
      panelBoleto.hidden = true;
      panelCarteira.hidden = true;

      if (selectedMethod === 'cartao') {
        panelCartao.hidden = false;
      } else if (selectedMethod === 'pix') {
        panelPix.hidden = false;
        renderFakeQrCode();
      } else if (selectedMethod === 'boleto') {
        panelBoleto.hidden = false;
      } else if (selectedMethod === 'carteira') {
        panelCarteira.hidden = false;
      }

      updatePaymentValues(selectedMethod);
    });
  });

  // Copiar código Pix ilustrativo
  const btnCopyPix = document.getElementById('btnCopyPix');
  const fakePixCode = document.getElementById('fakePixCode');

  btnCopyPix.addEventListener('click', () => {
    fakePixCode.select();
    navigator.clipboard?.writeText(fakePixCode.value);
    btnCopyPix.textContent = 'Copiado!';
    setTimeout(() => {
      btnCopyPix.textContent = 'Copiar código';
    }, 2000);
  });

  // Máscaras dos campos do cartão
  const cardNumber = document.getElementById('cardNumber');
  const cardExpiry = document.getElementById('cardExpiry');
  const cardCvv = document.getElementById('cardCvv');

  cardNumber.addEventListener('input', (e) => {
    let digits = e.target.value.replace(/\D/g, '').slice(0, 16);
    e.target.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
  });

  cardExpiry.addEventListener('input', (e) => {
    let digits = e.target.value.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) {
      e.target.value = `${digits.slice(0, 2)}/${digits.slice(2)}`;
    } else {
      e.target.value = digits;
    }
  });

  cardCvv.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 4);
  });

  // Botão Finalizar Pagamento -> Salva método escolhido e redireciona para finalizado.html
  const btnFinishPayment = document.getElementById('btnFinishPayment');
  btnFinishPayment.addEventListener('click', () => {
    const finalOrder = {
      ...(savedOrder || {}),
      nome: productName,
      imagem: productImage,
      quantidade: quantity,
      metodoPagamento: selectedMethod,
      valorPago: selectedMethod === 'pix' ? totalPix : totalCard
    };
    localStorage.setItem('pedidoAtual', JSON.stringify(finalOrder));
    window.location.href = '../finalizado/finalizado.html';
  });
});