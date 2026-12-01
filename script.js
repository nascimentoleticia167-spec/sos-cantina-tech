// 1. Cardápio da Cantina (Produtos e Promoções do Dia)
let totalItens = 0;
const contadorSacola = document.getElementById('cart-count');
const botoesAdicionar = document.querySelectorAll('.add-btn');

botoesAdicionar.forEach(botao => {
  botao.addEventListener('click', () => {
    totalItens++;
    contadorSacola.textContent = totalItens;

    const textoOriginal = botao.textContent;
    botao.textContent = '✓ Adicionado';
    botao.style.background = '#527a55';

    setTimeout(() => {
      botao.textContent = textoOriginal;
      botao.style.background = '';
    }, 900);
  });
});

const campoBusca = document.getElementById('search-input');
const cardsProdutos = document.querySelectorAll('.product-card');

campoBusca.addEventListener('input', () => {
  const termo = campoBusca.value.toLowerCase();

  cardsProdutos.forEach(card => {
    const titulo = card.querySelector('h4').textContent.toLowerCase();
    const descricao = card.querySelector('p').textContent.toLowerCase();

    if (titulo.includes(termo) || descricao.includes(termo)) {
      card.style.display = 'flex';
    } else {
      card.style.display = 'none';
    }
  });
});
