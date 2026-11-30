document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('searchInput');
  const searchBtn = document.getElementById('searchBtn');
  const categoryCards = document.querySelectorAll('.category-card');
  const productCards = document.querySelectorAll('.product-card');
  const sectionBlocks = document.querySelectorAll('.section-block[data-section]');
  const emptyFilterMsg = document.getElementById('emptyFilterMsg');
  const cartToast = document.getElementById('cartToast');

  let activeCategory = '';

  function showToast(message) {
    cartToast.textContent = message;
    cartToast.hidden = false;
    clearTimeout(cartToast._timer);
    cartToast._timer = setTimeout(() => {
      cartToast.hidden = true;
    }, 2400);
  }

  // Filtragem por busca e categoria
  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    productCards.forEach((card) => {
      const name = (card.dataset.name || '').toLowerCase();
      const categories = (card.dataset.category || '').toLowerCase();

      const matchesSearch = !query || name.includes(query);
      const matchesCat = !activeCategory || categories.includes(activeCategory.toLowerCase());

      if (matchesSearch && matchesCat) {
        card.style.display = '';
        visibleCount++;
      } else {
        card.style.display = 'none';
      }
    });

    // Esconde seções que ficarem sem produtos visíveis no filtro
    sectionBlocks.forEach((section) => {
      const hasVisible = Array.from(section.querySelectorAll('.product-card')).some(
        (c) => c.style.display !== 'none'
      );
      section.style.display = hasVisible ? '' : 'none';
    });

    emptyFilterMsg.hidden = visibleCount > 0;
  }

  searchInput.addEventListener('input', applyFilters);
  searchBtn.addEventListener('click', applyFilters);

  categoryCards.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.category;
      if (activeCategory === selected) {
        activeCategory = '';
        btn.classList.remove('active');
      } else {
        categoryCards.forEach((c) => c.classList.remove('active'));
        activeCategory = selected;
        btn.classList.add('active');
      }
      applyFilters();
    });
  });

  // Favoritar produto
  document.querySelectorAll('.fav-btn').forEach((favBtn) => {
    favBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      favBtn.classList.toggle('favorited');
    });
  });

  // Adicionar direto ao carrinho via ícone azul
  document.querySelectorAll('.add-cart-btn').forEach((cartBtn) => {
    cartBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const card = cartBtn.closest('.product-card');
      const selectedProduct = {
        nome: card.dataset.name,
        preco: Number(card.dataset.price),
        imagem: card.dataset.image,
        quantidade: 1
      };
      localStorage.setItem('produtoSelecionado', JSON.stringify(selectedProduct));
      showToast(`${selectedProduct.nome} adicionado ao carrinho!`);
    });
  });

  // Clicar no card do produto abre a página correspondente dele
  productCards.forEach((card) => {
    card.addEventListener('click', () => {
      const selectedProduct = {
        nome: card.dataset.name,
        preco: Number(card.dataset.price),
        imagem: card.dataset.image,
        quantidade: 1
      };
      localStorage.setItem('produtoSelecionado', JSON.stringify(selectedProduct));
      window.location.href = card.dataset.url || '../produto/produto.html';
    });
  });
});