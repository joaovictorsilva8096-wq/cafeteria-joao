document.addEventListener('DOMContentLoaded', () => {
    // 1. Carrega os dados salvos pelo checkout.js
    const dadosConfirmacaoRaw = localStorage.getItem('dadosConfirmacao');
    
    if (!dadosConfirmacaoRaw) {
        alert("Nenhum dado de pedido encontrado. Redirecionando...");
        window.location.href = 'index.html';
        return;
    }

    const dados = JSON.parse(dadosConfirmacaoRaw);

    // Elementos da página
    const totalFinalElement = document.getElementById('total-final');
    const pagamentoFinalElement = document.getElementById('pagamento-final');
    const instrucoesDiv = document.getElementById('instrucoes-pagamento');

    // 2. Preenche os dados do pedido
    totalFinalElement.textContent = dados.total;
    
    let nomePagamento = '';
    
    // 3. Gera as instruções específicas
    switch (dados.pagamento) {
        case 'pix':
            nomePagamento = 'PIX';
            // Configura o fundo para Pix (definido no CSS)
            instrucoesDiv.style.backgroundColor = 'var(--pix-bg)'; 
            instrucoesDiv.style.borderColor = 'var(--border-color)';
            
            instrucoesDiv.innerHTML = `
                <h2>Pagar com PIX</h2>
                <p>Para concluir a compra de <strong>${dados.total}</strong>, utilize o **QR Code** ou a **Chave** abaixo. O processamento é **imediato**.</p>
                
                <div class="qrcode-wrapper">
                    <img src="img/qrcode_pix.png" alt="QR Code PIX para pagamento" 
                         style="width: 220px; height: 220px; display: block; margin: 0 auto; border-radius: 5px;">
                    <p style="margin-top: 15px; font-weight: 500;">Escaneie o código com seu app de banco.</p>
                </div>

                <p><strong>Ou utilize a Chave Copia e Cola:</strong></p>
                <code class="pix-code">00020126330014BR.GOV.BCB.PIX0111499123456780000000000</code>
                
                <div class="aviso-expiracao">
                    Seu pedido só é garantido após o pagamento. O código PIX tem validade de 30 minutos.
                </div>
            `;
            break;

        case 'boleto':
            nomePagamento = 'Boleto Bancário';
            // Ajusta o fundo para Boleto
            instrucoesDiv.style.backgroundColor = '#fcfcfc'; 
            instrucoesDiv.style.borderColor = '#ddd';
            
            instrucoesDiv.innerHTML = `
                <h2>Pagar com Boleto Bancário</h2>
                <p>O boleto para o valor de <strong>${dados.total}</strong> foi gerado com sucesso. Você pode pagar em qualquer agência ou aplicativo.</p>
                
                <p style="margin-top: 20px;"><strong>Código de Barras:</strong></p>
                <code class="pix-code">23790.00108 60000.000004 81000.000000 0 91760000000000</code>
                
                <p style="margin-top: 15px;">Atenção: O prazo de compensação do boleto é de 1 a 3 dias úteis.</p>
                <button onclick="alert('Simulação de impressão do Boleto')" class="btn-cta" style="background-color: var(--secondary-color); color: white; margin-top: 30px; width: auto; padding: 12px 30px;">Imprimir/Salvar Boleto</button>
            `;
            break;

        case 'cartao':
            nomePagamento = 'Cartão de Crédito/Débito';
            // Fundo de sucesso para cartão
            instrucoesDiv.style.backgroundColor = '#e6ffef'; 
            instrucoesDiv.style.borderColor = '#99e6b3';
            
            // SAUDAÇÃO E ANIMAÇÃO DE SUCESSO APRIMORADA:
            instrucoesDiv.innerHTML = `
                <div class="animacao-sucesso">🎉</div>
                <h2 style="color: var(--success-color); font-size: 2.5em; margin-bottom: 10px;">Pagamento Aprovado!</h2>
                <h3 style="color: var(--primary-color); font-size: 1.8em; margin-bottom: 30px;">Parabéns, sua compra foi finalizada com sucesso!</h3>
                <p>Seu pedido está sendo preparado para o envio. Você receberá o código de rastreio em breve por e-mail.</p>
                <p style="font-weight: bold; font-size: 1.2em; margin-top: 25px;">Obrigado por escolher a Zé Adriano Café!</p>
            `;
            break;

        default:
            nomePagamento = 'Método Desconhecido';
            instrucoesDiv.innerHTML = `<p>Ocorreu um erro ao carregar as instruções de pagamento.</p>`;
    }
    
    pagamentoFinalElement.textContent = nomePagamento;

    // 4. Limpa os dados temporários
    localStorage.removeItem('dadosConfirmacao');
});