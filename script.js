// CHAVE ÚNICA para salvar/carregar no navegador
const STORAGE_KEY = 'carrinhoSaborSupremo';

// --- Funções de Gerenciamento de Dados ---

function carregarCarrinho() {
    const carrinhoData = localStorage.getItem(STORAGE_KEY);
    return JSON.parse(carrinhoData) || [];
}

function salvarCarrinho(carrinho) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(carrinho));
}

// --- Funções de Interface (UI) ---

function atualizarContadorCarrinho() {
    const carrinho = carregarCarrinho();
    const totalItens = carrinho.reduce((total, item) => total + item.quantidade, 0);
    const contador = document.querySelector('.btn-carrinho');
    if (contador) {
        contador.textContent = `🛒 (${totalItens})`;
    }
}

// --- Lógica de Eventos ---

document.addEventListener('click', function(e) {
    if (e.target.classList.contains('btn-add')) {
        let carrinho = carregarCarrinho();
        
        const produtoId = e.target.getAttribute('data-id');
        const nome = e.target.getAttribute('data-nome'); 
        const preco = parseFloat(e.target.getAttribute('data-preco')); 

        const itemExistente = carrinho.find(item => item.id === produtoId);

        if (itemExistente) {
            itemExistente.quantidade++;
        } else {
            carrinho.push({
                id: produtoId,
                nome: nome,
                preco: preco,
                quantidade: 1
            });
        }

        alert(`"${nome}" adicionado ao carrinho!`);
        salvarCarrinho(carrinho);
        atualizarContadorCarrinho();
    }
});

// Inicializa o contador ao carregar a página
document.addEventListener('DOMContentLoaded', atualizarContadorCarrinho);
