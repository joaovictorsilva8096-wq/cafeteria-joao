document.addEventListener('DOMContentLoaded', () => {
    // CHAVE ÚNICA - DEVE SER A MESMA USADA NO script.js
    const STORAGE_KEY = 'carrinhoSaborSupremo';
    
    // Puxa os dados do carrinho do localStorage
    const carrinho = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    
    const itensCarrinhoDiv = document.getElementById('itens-carrinho');
    const subtotalSpan = document.getElementById('subtotal');
    const freteSpan = document.getElementById('frete');
    const totalGeralSpan = document.getElementById('total-geral');
    const finalizarBtn = document.querySelector('.finalizar-btn');

    let subtotal = 0;
    const frete = 5.00; // Frete fixo (exemplo)

    itensCarrinhoDiv.innerHTML = ''; 

    // --- Lógica de Renderização e Cálculo ---
    if (carrinho.length === 0) {
        itensCarrinhoDiv.innerHTML = '<p>Seu carrinho está vazio. Volte para o <a href="index.html">Início</a>!</p>';
        finalizarBtn.disabled = true;
        finalizarBtn.textContent = 'Carrinho Vazio';
    } else {
        carrinho.forEach(item => {
            const precoItem = item.preco * item.quantidade;
            subtotal += precoItem;

            const itemHTML = `
                <div class="item-resumo">
                    <span>${item.nome} (x${item.quantidade})</span>
                    <span>R$ ${precoItem.toFixed(2).replace('.', ',')}</span>
                </div>
            `;
            itensCarrinhoDiv.innerHTML += itemHTML;
        });

        // Atualiza os totais
        subtotalSpan.textContent = `R$ ${subtotal.toFixed(2).replace('.', ',')}`;
        freteSpan.textContent = `R$ ${frete.toFixed(2).replace('.', ',')}`;
        
        const totalGeral = subtotal + frete;
        totalGeralSpan.textContent = `R$ ${totalGeral.toFixed(2).replace('.', ',')}`;
        
        // --- Lógica de Submissão do Formulário (Redirecionamento para Confirmação) ---
        document.getElementById('form-checkout').addEventListener('submit', function(e) {
            e.preventDefault();
            
            // 1. Coleta o método de pagamento
            const formaPagamento = document.querySelector('input[name="pagamento"]:checked').value;
            
            // 2. Salva os dados para a página de confirmação
            const totalGeralTexto = totalGeralSpan.textContent;

            const dadosConfirmacao = {
                total: totalGeralTexto,
                pagamento: formaPagamento,
                // Adicione dados do formulário aqui, se precisar
            };

            // Salva os dados de confirmação em uma nova chave temporária
            localStorage.setItem('dadosConfirmacao', JSON.stringify(dadosConfirmacao));
            
            // 3. Limpa o carrinho
            localStorage.removeItem(STORAGE_KEY);
            
            // 4. Redireciona para a nova página de confirmação
            window.location.href = 'confirmacao.html';
        });
    }
});