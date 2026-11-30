document.addEventListener('DOMContentLoaded', () => {
  const modal = document.getElementById('editModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalFields = document.getElementById('modalFields');
  const modalForm = document.getElementById('modalForm');
  const btnCloseModal = document.getElementById('btnCloseModal');
  const tabContentArea = document.getElementById('tabContentArea');

  let currentEditMode = null;

  // Dados fictícios da Maria Luiza
  const userData = {
    username: 'Maria Luiza',
    email: 'marialuiza@gmail.com',
    phone: '(11) 1234-5678',
    cpf: '432.***.***-89',
    cards: [
      {
        brand: 'VISA',
        fullNumber: '1234 5678 9012 3456',
        maskedNumber: '•••• •••• •••• 3456',
        holder: 'Maria Luiza',
        expiry: '08/29',
        showFull: false
      }
    ],
    bankAccount: {
      bank: 'Nubank (260)',
      agency: '0001',
      account: '9876543-2',
      holder: 'Maria Luiza'
    },
    addresses: [
      {
        type: 'Casa',
        recipient: 'Maria Luiza',
        phone: '(11) 1234-5678',
        cep: '18550-000',
        street: 'Rua das Acácias',
        number: '245',
        district: 'Centro',
        city: 'Boituva - SP',
        primary: true
      }
    ],
    privacy: {
      emailPromos: true,
      smsUpdates: true,
      recommendations: true,
      publicProfile: false
    }
  };

  // Trocar foto de perfil
  const largeAvatarBox = document.getElementById('largeAvatarBox');
  const btnTriggerPhoto = document.getElementById('btnTriggerPhoto');
  const photoFileInput = document.getElementById('photoFileInput');
  const avatarPreviewImg = document.getElementById('avatarPreviewImg');
  const avatarDefaultSvg = document.getElementById('avatarDefaultSvg');

  const openPhotoPicker = () => photoFileInput.click();
  largeAvatarBox.addEventListener('click', openPhotoPicker);
  btnTriggerPhoto.addEventListener('click', openPhotoPicker);

  photoFileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      avatarPreviewImg.src = ev.target.result;
      avatarPreviewImg.hidden = false;
      avatarDefaultSvg.style.display = 'none';
    };
    reader.readAsDataURL(file);
  });

  // Renderização da aba: PERFIL
  function renderPerfilTab() {
    const mainAddr = userData.addresses[0];
    tabContentArea.innerHTML = `
      <div class="profile-header">
        <div>
          <h1>MEU PERFIL</h1>
          <p class="subtitle">Gerenciar e proteger a sua conta</p>
        </div>
      </div>

      <div class="info-grid">
        <div class="field-box">
          <div class="field-top">
            <span class="field-label">MEU EMAIL</span>
            <span class="badge-verified">Verificado</span>
          </div>
          <div class="field-value">${userData.email}</div>
        </div>

        <div class="field-box">
          <div class="field-top">
            <span class="field-label">NOME DE USUÁRIO</span>
            <button type="button" class="action-link" id="btnEditUsername">Editar</button>
          </div>
          <div class="field-value" id="usernameDisplay">${userData.username}</div>
        </div>

        <div class="field-box">
          <div class="field-top">
            <span class="field-label">TELEFONE</span>
          </div>
          <div class="field-value">${userData.phone}</div>
        </div>

        <div class="field-box">
          <div class="field-top">
            <span class="field-label">CPF</span>
          </div>
          <div class="field-value">${userData.cpf}</div>
        </div>
      </div>

      <div class="address-section">
        <div class="address-header">
          <h2>ÚLTIMO ENDEREÇO CADASTRADO</h2>
          <button type="button" class="action-link with-icon" id="btnChangeAddress">
            <svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="#111827" stroke-width="2">
              <path d="M12 20h9"></path>
              <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z"></path>
            </svg>
            Trocar endereço
          </button>
        </div>

        <div class="address-box">
          <div class="addr-col">
            <span class="addr-label">CEP</span>
            <strong class="addr-val" id="addrCep">${mainAddr.cep}</strong>
          </div>
          <div class="addr-col">
            <span class="addr-label">RESIDÊNCIA</span>
            <strong class="addr-val" id="addrType">${mainAddr.type}</strong>
          </div>
          <div class="addr-col">
            <span class="addr-label">ENDEREÇO</span>
            <strong class="addr-val" id="addrStreet">${mainAddr.street}</strong>
          </div>
          <div class="addr-col">
            <span class="addr-label">NÚMERO</span>
            <strong class="addr-val" id="addrNumber">${mainAddr.number}</strong>
          </div>
        </div>
      </div>
    `;

    document.getElementById('btnEditUsername').addEventListener('click', () => {
      currentEditMode = 'username';
      modalTitle.textContent = 'Editar Nome de Usuário';
      modalFields.innerHTML = `
        <div class="modal-group">
          <label for="inputUsername">Novo nome de usuário</label>
          <input type="text" id="inputUsername" value="${userData.username}" required />
        </div>
      `;
      modal.hidden = false;
    });

    document.getElementById('btnChangeAddress').addEventListener('click', () => {
      currentEditMode = 'address';
      modalTitle.textContent = 'Trocar Endereço';
      modalFields.innerHTML = `
        <div class="modal-group">
          <label for="inputCep">CEP</label>
          <input type="text" id="inputCep" value="${mainAddr.cep}" required />
        </div>
        <div class="modal-group">
          <label for="inputType">Residência</label>
          <input type="text" id="inputType" value="${mainAddr.type}" required />
        </div>
        <div class="modal-group">
          <label for="inputStreet">Endereço</label>
          <input type="text" id="inputStreet" value="${mainAddr.street}" required />
        </div>
        <div class="modal-group">
          <label for="inputNumber">Número</label>
          <input type="text" id="inputNumber" value="${mainAddr.number}" required />
        </div>
      `;
      modal.hidden = false;
    });
  }

  // Renderização da aba: CARTÕES / CONTA BANCÁRIA
  function renderCartoesTab() {
    const cardsHtml = userData.cards.map((card, index) => `
      <div class="credit-card-visual">
        <div class="cc-top">
          <div class="cc-chip"></div>
          <span class="cc-brand">${card.brand}</span>
        </div>
        <div class="cc-number-row">
          <span class="cc-number">${card.showFull ? card.fullNumber : card.maskedNumber}</span>
          <button type="button" class="cc-toggle-btn" data-card-index="${index}">
            ${card.showFull ? 'Ocultar' : 'Ver número'}
          </button>
        </div>
        <div class="cc-bottom">
          <div>
            <span class="cc-meta-label">Titular</span>
            <span class="cc-meta-val">${card.holder}</span>
          </div>
          <div>
            <span class="cc-meta-label">Validade</span>
            <span class="cc-meta-val">${card.expiry}</span>
          </div>
        </div>
      </div>
    `).join('');

    tabContentArea.innerHTML = `
      <div class="profile-header">
        <div>
          <h1>CARTÕES / CONTA BANCÁRIA</h1>
          <p class="subtitle">Gerencie seus métodos de pagamento salvos</p>
        </div>
        <button type="button" class="btn-primary-tab" id="btnAddCard">+ Adicionar Cartão</button>
      </div>

      <div class="tab-section-block">
        <h2 class="tab-section-title">Meus Cartões de Crédito</h2>
        <div class="cards-grid">${cardsHtml}</div>
      </div>

      <div class="tab-section-block">
        <h2 class="tab-section-title">Conta Bancária para Reembolso</h2>
        <div class="address-box">
          <div class="addr-col">
            <span class="addr-label">BANCO</span>
            <strong class="addr-val">${userData.bankAccount.bank}</strong>
          </div>
          <div class="addr-col">
            <span class="addr-label">AGÊNCIA</span>
            <strong class="addr-val">${userData.bankAccount.agency}</strong>
          </div>
          <div class="addr-col">
            <span class="addr-label">CONTA CORRENTE</span>
            <strong class="addr-val">${userData.bankAccount.account}</strong>
          </div>
          <div class="addr-col">
            <span class="addr-label">TITULAR</span>
            <strong class="addr-val">${userData.bankAccount.holder}</strong>
          </div>
        </div>
      </div>
    `;

    document.querySelectorAll('.cc-toggle-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.cardIndex);
        userData.cards[idx].showFull = !userData.cards[idx].showFull;
        renderCartoesTab();
      });
    });

    document.getElementById('btnAddCard').addEventListener('click', () => {
      currentEditMode = 'addCard';
      modalTitle.textContent = 'Adicionar Cartão de Crédito';
      modalFields.innerHTML = `
        <div class="modal-group">
          <label for="inputCardBrand">Bandeira</label>
          <input type="text" id="inputCardBrand" value="VISA" required />
        </div>
        <div class="modal-group">
          <label for="inputCardNumber">Número do Cartão</label>
          <input type="text" id="inputCardNumber" placeholder="1234 5678 9012 3456" required />
        </div>
        <div class="modal-group">
          <label for="inputCardHolder">Nome do Titular</label>
          <input type="text" id="inputCardHolder" value="Maria Luiza" required />
        </div>
        <div class="modal-group">
          <label for="inputCardExpiry">Validade (MM/AA)</label>
          <input type="text" id="inputCardExpiry" placeholder="09/30" required />
        </div>
      `;
      modal.hidden = false;
    });
  }

  // Renderização da aba: ENDEREÇOS
  function renderEnderecosTab() {
    const listHtml = userData.addresses.map((addr, index) => `
      <div class="address-detail-card">
        <div>
          <p class="addr-detail-name">
            ${addr.recipient} — ${addr.type}
            ${addr.primary ? '<span class="addr-badge-primary">Principal</span>' : ''}
          </p>
          <p class="addr-detail-line">Telefone: ${addr.phone}</p>
          <p class="addr-detail-line">${addr.street}, nº ${addr.number} — ${addr.district}</p>
          <p class="addr-detail-line">CEP: ${addr.cep} | ${addr.city}</p>
        </div>
        <button type="button" class="action-link btn-edit-addr-item" data-addr-index="${index}">Editar</button>
      </div>
    `).join('');

    tabContentArea.innerHTML = `
      <div class="profile-header">
        <div>
          <h1>MEUS ENDEREÇOS</h1>
          <p class="subtitle">Endereços cadastrados para entrega</p>
        </div>
        <button type="button" class="btn-primary-tab" id="btnAddNewAddress">+ Novo Endereço</button>
      </div>

      <div class="address-cards-list">${listHtml}</div>
    `;

    document.querySelectorAll('.btn-edit-addr-item').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.addrIndex);
        const item = userData.addresses[idx];
        currentEditMode = `editAddress_${idx}`;
        modalTitle.textContent = 'Editar Endereço';
        modalFields.innerHTML = `
          <div class="modal-group">
            <label for="inputAddrRecipient">Nome do Destinatário</label>
            <input type="text" id="inputAddrRecipient" value="${item.recipient}" required />
          </div>
          <div class="modal-group">
            <label for="inputAddrPhone">Telefone</label>
            <input type="text" id="inputAddrPhone" value="${item.phone}" required />
          </div>
          <div class="modal-group">
            <label for="inputAddrType">Tipo (Casa / Trabalho)</label>
            <input type="text" id="inputAddrType" value="${item.type}" required />
          </div>
          <div class="modal-group">
            <label for="inputAddrCep">CEP</label>
            <input type="text" id="inputAddrCep" value="${item.cep}" required />
          </div>
          <div class="modal-group">
            <label for="inputAddrStreet">Rua / Avenida</label>
            <input type="text" id="inputAddrStreet" value="${item.street}" required />
          </div>
          <div class="modal-group">
            <label for="inputAddrNumber">Número</label>
            <input type="text" id="inputAddrNumber" value="${item.number}" required />
          </div>
        `;
        modal.hidden = false;
      });
    });

    document.getElementById('btnAddNewAddress').addEventListener('click', () => {
      currentEditMode = 'newAddress';
      modalTitle.textContent = 'Adicionar Novo Endereço';
      modalFields.innerHTML = `
        <div class="modal-group">
          <label for="inputAddrRecipient">Nome do Destinatário</label>
          <input type="text" id="inputAddrRecipient" value="Maria Luiza" required />
        </div>
        <div class="modal-group">
          <label for="inputAddrPhone">Telefone</label>
          <input type="text" id="inputAddrPhone" value="(11) 1234-5678" required />
        </div>
        <div class="modal-group">
          <label for="inputAddrType">Tipo (Casa / Trabalho)</label>
          <input type="text" id="inputAddrType" value="Casa" required />
        </div>
        <div class="modal-group">
          <label for="inputAddrCep">CEP</label>
          <input type="text" id="inputAddrCep" placeholder="18550-000" required />
        </div>
        <div class="modal-group">
          <label for="inputAddrStreet">Rua / Avenida</label>
          <input type="text" id="inputAddrStreet" placeholder="Rua das Flores" required />
        </div>
        <div class="modal-group">
          <label for="inputAddrNumber">Número</label>
          <input type="text" id="inputAddrNumber" placeholder="100" required />
        </div>
      `;
      modal.hidden = false;
    });
  }

  // Renderização da aba: TROCAR DE SENHA
  function renderSenhaTab() {
    tabContentArea.innerHTML = `
      <div class="profile-header">
        <div>
          <h1>TROCAR DE SENHA</h1>
          <p class="subtitle">Para a sua segurança, não compartilhe sua senha com outras pessoas</p>
        </div>
      </div>

      <form class="password-form-card" id="changePasswordForm">
        <div class="form-field-tab">
          <label for="currentPassword">Senha Atual</label>
          <input type="password" id="currentPassword" value="12345678" required />
        </div>

        <div class="form-field-tab">
          <label for="newPassword">Nova Senha</label>
          <input type="password" id="newPassword" placeholder="Digite a nova senha" required />
        </div>

        <div class="form-field-tab">
          <label for="confirmNewPassword">Confirmar Nova Senha</label>
          <input type="password" id="confirmNewPassword" placeholder="Repita a nova senha" required />
        </div>

        <button type="submit" class="btn-primary-tab">Atualizar Senha</button>
        <p class="tab-feedback" id="passwordFeedback" aria-live="polite"></p>
      </form>
    `;

    document.getElementById('changePasswordForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const nova = document.getElementById('newPassword').value;
      const confirma = document.getElementById('confirmNewPassword').value;
      const feedback = document.getElementById('passwordFeedback');

      if (nova.length < 6) {
        feedback.style.color = '#dc2626';
        feedback.textContent = 'A nova senha deve ter pelo menos 6 caracteres.';
        return;
      }

      if (nova !== confirma) {
        feedback.style.color = '#dc2626';
        feedback.textContent = 'As senhas não coincidem.';
        return;
      }

      feedback.style.color = '#16a34a';
      feedback.textContent = 'Senha alterada com sucesso!';
      document.getElementById('newPassword').value = '';
      document.getElementById('confirmNewPassword').value = '';
    });
  }

  // Renderização da aba: CONFIGURAÇÕES DE PRIVACIDADE
  function renderPrivacidadeTab() {
    tabContentArea.innerHTML = `
      <div class="profile-header">
        <div>
          <h1>CONFIGURAÇÕES DE PRIVACIDADE</h1>
          <p class="subtitle">Controle suas preferências de dados e comunicações</p>
        </div>
      </div>

      <div class="privacy-list">
        <div class="privacy-item">
          <div class="privacy-info">
            <h3>Ofertas e Cupons por E-mail</h3>
            <p>Receber promoções exclusivas da Velocity Sports no e-mail ${userData.email}</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="privEmail" ${userData.privacy.emailPromos ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="privacy-item">
          <div class="privacy-info">
            <h3>Notificações de Pedidos por SMS / WhatsApp</h3>
            <p>Receber atualizações de entrega no número ${userData.phone}</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="privSms" ${userData.privacy.smsUpdates ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="privacy-item">
          <div class="privacy-info">
            <h3>Recomendações Personalizadas</h3>
            <p>Usar histórico de visualização para sugerir artigos esportivos</p>
          </div>
          <label class="switch">
            <input type="checkbox" id="privRec" ${userData.privacy.recommendations ? 'checked' : ''} />
            <span class="slider"></span>
          </label>
        </div>

        <div class="privacy-item">
          <div class="privacy-info">
            <h3>Exclusão de Conta</h3>
            <p>Solicitar a remoção permanente da conta e dos dados cadastrados</p>
          </div>
          <button type="button" class="btn-danger-outline" id="btnDeleteAccount">Solicitar Exclusão</button>
        </div>
      </div>
      <p class="tab-feedback" id="privacyFeedback" aria-live="polite"></p>
    `;

    const feedback = document.getElementById('privacyFeedback');
    const saveToggle = (key, checked) => {
      userData.privacy[key] = checked;
      feedback.style.color = '#16a34a';
      feedback.textContent = 'Preferência de privacidade atualizada.';
    };

    document.getElementById('privEmail').addEventListener('change', (e) => saveToggle('emailPromos', e.target.checked));
    document.getElementById('privSms').addEventListener('change', (e) => saveToggle('smsUpdates', e.target.checked));
    document.getElementById('privRec').addEventListener('change', (e) => saveToggle('recommendations', e.target.checked));

    document.getElementById('btnDeleteAccount').addEventListener('click', () => {
      feedback.style.color = '#dc2626';
      feedback.textContent = 'Solicitação registrada. Um e-mail de confirmação foi enviado para Maria Luiza.';
    });
  }

  // Salvar alterações do modal
  modalForm.addEventListener('submit', (e) => {
    e.preventDefault();

    if (currentEditMode === 'username') {
      const val = document.getElementById('inputUsername').value.trim();
      if (val) {
        userData.username = val;
        document.getElementById('sidebarDisplayName').textContent = val.length > 12 ? val.slice(0, 11) + '...' : val;
        renderPerfilTab();
      }
    } else if (currentEditMode === 'address') {
      userData.addresses[0].cep = document.getElementById('inputCep').value.trim();
      userData.addresses[0].type = document.getElementById('inputType').value.trim();
      userData.addresses[0].street = document.getElementById('inputStreet').value.trim();
      userData.addresses[0].number = document.getElementById('inputNumber').value.trim();
      renderPerfilTab();
    } else if (currentEditMode === 'addCard') {
      const rawNum = document.getElementById('inputCardNumber').value.replace(/\s+/g, '');
      const formatted = rawNum.replace(/(.{4})/g, '$1 ').trim();
      const last4 = rawNum.slice(-4) || '3456';
      userData.cards.push({
        brand: document.getElementById('inputCardBrand').value.trim().toUpperCase() || 'VISA',
        fullNumber: formatted || '1234 5678 9012 3456',
        maskedNumber: `•••• •••• •••• ${last4}`,
        holder: document.getElementById('inputCardHolder').value.trim() || 'Maria Luiza',
        expiry: document.getElementById('inputCardExpiry').value.trim() || '09/30',
        showFull: false
      });
      renderCartoesTab();
    } else if (currentEditMode && currentEditMode.startsWith('editAddress_')) {
      const idx = Number(currentEditMode.split('_')[1]);
      userData.addresses[idx].recipient = document.getElementById('inputAddrRecipient').value.trim();
      userData.addresses[idx].phone = document.getElementById('inputAddrPhone').value.trim();
      userData.addresses[idx].type = document.getElementById('inputAddrType').value.trim();
      userData.addresses[idx].cep = document.getElementById('inputAddrCep').value.trim();
      userData.addresses[idx].street = document.getElementById('inputAddrStreet').value.trim();
      userData.addresses[idx].number = document.getElementById('inputAddrNumber').value.trim();
      renderEnderecosTab();
    } else if (currentEditMode === 'newAddress') {
      userData.addresses.push({
        recipient: document.getElementById('inputAddrRecipient').value.trim(),
        phone: document.getElementById('inputAddrPhone').value.trim(),
        type: document.getElementById('inputAddrType').value.trim(),
        cep: document.getElementById('inputAddrCep').value.trim(),
        street: document.getElementById('inputAddrStreet').value.trim(),
        number: document.getElementById('inputAddrNumber').value.trim(),
        district: 'Centro',
        city: 'Boituva - SP',
        primary: false
      });
      renderEnderecosTab();
    }

    modal.hidden = true;
  });

  btnCloseModal.addEventListener('click', () => {
    modal.hidden = true;
  });

  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.hidden = true;
  });

  // Navegação entre as abas do menu lateral
  const menuButtons = document.querySelectorAll('.menu-item, .main-nav-item');
  menuButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.menu-item, .main-nav-item').forEach((item) => item.classList.remove('active'));
      btn.classList.add('active');

      const tab = btn.dataset.tab;
      if (tab === 'perfil') renderPerfilTab();
      else if (tab === 'cartoes') renderCartoesTab();
      else if (tab === 'enderecos') renderEnderecosTab();
      else if (tab === 'senha') renderSenhaTab();
      else if (tab === 'privacidade') renderPrivacidadeTab();
    });
  });

  // Inicializa o nome lateral e a aba principal com os dados de Maria Luiza
  document.getElementById('sidebarDisplayName').textContent = userData.username;
  renderPerfilTab();
});