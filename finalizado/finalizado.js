document.addEventListener('DOMContentLoaded', () => {
  const btnBackHome = document.getElementById('btnBackHome');

  if (btnBackHome) {
    btnBackHome.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = './home.html';
    });
  }
});