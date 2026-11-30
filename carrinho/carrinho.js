document.addEventListener('DOMContentLoaded', () => {
  const cartItem = document.getElementById('cartItem');
  const emptyCartMessage = document.getElementById('emptyCartMessage');

  const btnDecrease = document.getElementById('btnDecrease');
  const btnIncrease = document.getElementById('btnIncrease');
  const btnRemoveItem = document.getElementById('btnRemoveItem');

  const qtyValue = document.getElementById('qtyValue');
  const detailQty = document.getElementById('detailQty');

  const itemPixTotal = document.getElementById('itemPixTotal');
  const itemCardTotal = document.getElementById('itemCardTotal');

  const summaryProducts = document.getElementById('summaryProducts');
  const summaryDiscounts = document.getElementById('summaryDiscounts');
  const summaryPixDiscount = document.getElementById('summaryPixDiscount');
  const shippingSummaryRow = document.getElementById('shippingSummaryRow');
  const summaryShipping = document.getElementById('summaryShipping');

  const finalPixTotal = document.getElementById('finalPixTotal');
  const finalCardTotal = document.getElementById('finalCardTotal');

  // Carrega o produto clicado na home (ou usa o padrão caso o usuário abra direto)
  const savedProductRaw = localStorage.getItem('produtoSelecionado');
  const savedProduct = savedProductRaw ? JSON.parse(savedProductRaw) : null;

  let productName = 'Chinelo Adilette Shower';
  let productImage = '../img/chinelo1.jpg%201.png';
  let unitCardPrice = 109.90;
  let unitPixDiscount = 7.00;

  if (savedProduct && savedProduct.nome) {
    productName = savedProduct.nome;

    // Garante que qualquer variação do Chinelo Adilette use a foto principal correta
    if (
      productName.toLowerCase().includes('chinelo') ||
      (savedProduct.imagem && savedProduct.imagem.includes('chinelinho'))
    ) {
      productImage = '../img/chinelo1.jpg%201.png';
    } else {
      productImage = savedProduct.imagem || '../img/chinelo1.jpg%201.png';
    }

    unitCardPrice = Number(savedProduct.preco) || 109.90;
    // Mantém ~6,5% de desconto no Pix proporcional ao valor do produto
    unitPixDiscount = Number((unitCardPrice * 0.065).toFixed(2));
  }

  // Atualiza os elementos visuais do card no carrinho
  const titleEl = cartItem.querySelector('.product-details h2');
  const imgEl = cartItem.querySelector('.product-thumb img');
  const fallbackEl = cartItem.querySelector('.thumb-fallback');

  if (titleEl) titleEl.textContent = productName;
  if (imgEl) {
    imgEl.style.display = '';
    if (fallbackEl) fallbackEl.style.display = 'none';
    imgEl.src = productImage;
    imgEl.alt = productName;
  }

  let quantity = (savedProduct && savedProduct.quantidade) ? Number(savedProduct.quantidade) : 1;
  let couponDiscount = 0;
  let shippingCost = 0;
  let hasItem = true;

  function formatMoney(value) {
    return value.toFixed(2).replace('.', ',');
  }

  function updateTotals() {
    if (!hasItem) {
      summaryProducts.textContent = '0,00';
      summaryDiscounts.textContent = '0,00';
      summaryPixDiscount.textContent = '0,00';
      finalPixTotal.textContent = 'R$ 0,00 no Pix';
      finalCardTotal.textContent = 'R$ 0,00 no Cartão';
      return;
    }

    const subtotalCard = unitCardPrice * quantity;
    const totalPixDiscount = unitPixDiscount * quantity;

    const totalCard = Math.max(0, subtotalCard - couponDiscount + shippingCost);
    const totalPix = Math.max(0, subtotalCard - totalPixDiscount - couponDiscount + shippingCost);

    const itemOnlyCard = subtotalCard;
    const itemOnlyPix = subtotalCard - totalPixDiscount;

    qtyValue.textContent = quantity;
    detailQty.textContent = quantity;

    itemPixTotal.textContent = `R$ ${formatMoney(itemOnlyPix)} no Pix`;
    itemCardTotal.textContent = `R$ ${formatMoney(itemOnlyCard)} no Cartão`;

    summaryProducts.textContent = formatMoney(subtotalCard);
    summaryDiscounts.textContent = formatMoney(couponDiscount);
    summaryPixDiscount.textContent = formatMoney(totalPixDiscount);

    finalPixTotal.textContent = `R$ ${formatMoney(totalPix)} no Pix`;
    finalCardTotal.textContent = `R$ ${formatMoney(totalCard)} no Cartão`;

    // Mantém o pedido sincronizado no localStorage para identificacao.html e pagamento.html
    localStorage.setItem('pedidoAtual', JSON.stringify({
      nome: productName,
      imagem: productImage,
      quantidade: quantity,
      unitCardPrice: unitCardPrice,
      unitPixDiscount: unitPixDiscount,
      subtotalCard: subtotalCard,
      totalPixDiscount: totalPixDiscount,
      couponDiscount: couponDiscount,
      shippingCost: shippingCost,
      totalCard: totalCard,
      totalPix: totalPix
    }));
  }

  // Inicializa os valores logo ao abrir a página
  updateTotals();

  // Controles de quantidade
  btnIncrease.addEventListener('click', () => {
    quantity += 1;
    updateTotals();
  });

  btnDecrease.addEventListener('click', () => {
    if (quantity > 1) {
      quantity -= 1;
      updateTotals();
    }
  });

  // Remover item
  btnRemoveItem.addEventListener('click', () => {
    hasItem = false;
    cartItem.remove();
    emptyCartMessage.hidden = false;
    localStorage.removeItem('produtoSelecionado');
    localStorage.removeItem('pedidoAtual');
    updateTotals();
  });

  // Máscara e cálculo de CEP
  const cepInput = document.getElementById('cepInput');
  const btnCalcCep = document.getElementById('btnCalcCep');
  const cepResult = document.getElementById('cepResult');

  cepInput.addEventListener('input', (e) => {
    let digits = e.target.value.replace(/\D/g, '').slice(0, 8);
    if (digits.length > 5) {
      digits = digits.slice(0, 5) + '-' + digits.slice(5);
    }
    e.target.value = digits;
  });

  btnCalcCep.addEventListener('click', () => {
    const cleanCep = cepInput.value.replace(/\D/g, '');
    cepResult.hidden = false;

    if (cleanCep.length !== 8) {
      cepResult.className = 'feedback-msg error';
      cepResult.textContent = 'Digite um CEP válido com 8 números.';
      return;
    }

    shippingCost = 14.90;
    shippingSummaryRow.hidden = false;
    summaryShipping.textContent = formatMoney(shippingCost);

    cepResult.className = 'feedback-msg';
    cepResult.textContent = `Entrega padrão: até 4 dias úteis (R$ ${formatMoney(shippingCost)})`;
    updateTotals();
  });

  // Aplicar Cupom de Desconto
  const couponInput = document.getElementById('couponInput');
  const btnApplyCoupon = document.getElementById('btnApplyCoupon');
  const couponResult = document.getElementById('couponResult');

  btnApplyCoupon.addEventListener('click', () => {
    const code = couponInput.value.trim().toUpperCase();
    couponResult.hidden = false;

    if (!code) {
      couponResult.className = 'feedback-msg error';
      couponResult.textContent = 'Digite um código de cupom.';
      return;
    }

    if (code === 'VELOCITY10' || code === 'PRIMEIRACOMPRA') {
      couponDiscount = 10.00;
      couponResult.className = 'feedback-msg';
      couponResult.textContent = `Cupom ${code} aplicado! Desconto de R$ 10,00.`;
    } else {
      couponDiscount = 0;
      couponResult.className = 'feedback-msg error';
      couponResult.textContent = 'Cupom inválido. Tente VELOCITY10.';
    }
    updateTotals();
  });

  // Botão Continuar -> Redireciona para identificacao.html
  const btnContinue = document.getElementById('btnContinue');
  btnContinue.addEventListener('click', () => {
    if (!hasItem) {
      alert('Adicione pelo menos um produto ao carrinho para continuar.');
      return;
    }
    updateTotals();
    window.location.href = '../identificacao/identificacao.html';
  });

  // Política de Frete
  const linkFrete = document.getElementById('linkFrete');
  linkFrete.addEventListener('click', (e) => {
    e.preventDefault();
    alert('Frete grátis para compras acima de R$ 299,90. Prazo estimado de 2 a 6 dias úteis conforme a região.');
  });
});