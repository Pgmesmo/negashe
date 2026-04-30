let carrinho = [];

/* =========================
   INICIALIZAÇÃO
========================= */

function iniciar() {
  carregarCarrinho();
  carregarProdutos();
  atualizarContador();
}

window.onload = iniciar;

/* =========================
   PRODUTOS (API)
========================= */

async function carregarProdutos() {
  const container = document.getElementById('produtosContainer');
  container.innerHTML = '<p>Carregando produtos...</p>';

  try {
    const res = await fetch('http://localhost:3000/produtos');
    const produtos = await res.json();

    container.innerHTML = '';

    produtos.forEach(p => {
      container.innerHTML += `
        <div class="produto">
          <img src="${p.img}" onclick="abrirModal('${p.nome}','${p.img}','${p.desc || ''}')">
          <h3>${p.nome}</h3>
          <p class="preco">R$ ${p.preco}</p>
          <button onclick="adicionarCarrinho('${p.nome}', ${p.preco}, '${p.img}')">
            Adicionar
          </button>
        </div>
      `;
    });

  } catch (erro) {
    container.innerHTML = '<p>Erro ao carregar produtos.</p>';
    console.error('Erro:', erro);
  }
}

/* =========================
   NAVEGAÇÃO
========================= */

function mostrarPagina(id) {
  document.querySelectorAll('.pagina').forEach(p => p.classList.remove('ativa'));
  document.getElementById(id).classList.add('ativa');

  if (id === 'carrinho') atualizarCarrinho();
}

/* =========================
   CARRINHO
========================= */

function adicionarCarrinho(nome, preco, img) {
  carrinho.push({ nome, preco, img });
  salvarCarrinho();
  atualizarContador();
}

function removerItem(i) {
  carrinho.splice(i, 1);
  salvarCarrinho();
  atualizarCarrinho();
  atualizarContador();
}

function atualizarCarrinho() {
  let lista = document.getElementById('listaCarrinho');
  let total = 0;

  lista.innerHTML = '';

  carrinho.forEach((item, i) => {
    lista.innerHTML += `
      <li>
        <img src="${item.img}">
        ${item.nome} - R$ ${item.preco}
        <button onclick="removerItem(${i})">X</button>
      </li>
    `;
    total += item.preco;
  });

  document.getElementById('total').textContent = 'Total: R$ ' + total;
}

function atualizarContador() {
  document.getElementById('contador').textContent = carrinho.length;
}

/* =========================
   LOCAL STORAGE
========================= */

function salvarCarrinho() {
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
}

function carregarCarrinho() {
  carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
}

/* =========================
   PAGAMENTO
========================= */

function irParaPagamento() {
  if (carrinho.length === 0) {
    alert('Carrinho vazio');
    return;
  }
  mostrarPagina('pagamento');
}

function confirmarPagamento() {
  carrinho = [];
  salvarCarrinho();
  atualizarContador();
  mostrarPagina('conclusao');
}

/* =========================
   MODAL
========================= */

function abrirModal(nome, img, desc) {
  document.getElementById('modal').style.display = 'flex';
  document.getElementById('modalTitulo').textContent = nome;
  document.getElementById('modalImg').src = img;
  document.getElementById('modalDescricao').textContent = desc;
}

function fecharModal() {
  document.getElementById('modal').style.display = 'none';
}

window.onclick = function(e) {
  let modal = document.getElementById('modal');
  if (e.target === modal) fecharModal();
};