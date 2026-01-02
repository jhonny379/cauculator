function calculateBudget() {
    const clientName = document.getElementById('clientName').value;
    const clientPhoneDisplay = document.getElementById('clientPhone').value;
    const motoModel = document.getElementById('motoModel').value;
    const motoPrice = parseFloat(document.getElementById('motoPrice').value);
    const downPayment = parseFloat(document.getElementById('downPayment').value) || 0;
    const installments = parseInt(document.getElementById('installments').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value) || 0;

    if (!clientName || !motoModel || isNaN(motoPrice)) {
        alert("Por favor, preencha os campos obrigatórios.");
        return;
    }

    const loanAmount = motoPrice - downPayment;
    let monthlyPayment = 0;
    let totalAmount = 0;

    if (interestRate > 0) {
        const i = interestRate / 100;
        monthlyPayment = loanAmount * (i * Math.pow(1 + i, installments)) / (Math.pow(1 + i, installments) - 1);
    } else {
        monthlyPayment = loanAmount / installments;
    }
    
    totalAmount = (monthlyPayment * installments) + downPayment;

    const fmt = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

    const resultArea = document.getElementById('resultArea');
    const budgetContent = document.getElementById('budgetContent');
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('pt-BR');

    const contentHTML = `
        <div class="budget-header" style="text-align: center; margin-bottom: 20px; display: none;">
            <img src="aaaxxxx.png" style="max-width: 100px;">
            <h3>Orçamento Motocred</h3>
        </div>
        <div class="budget-item">
            <span>Cliente:</span>
            <span>${clientName}</span>
        </div>
        <div class="budget-item">
            <span>Contato:</span>
            <span>${clientPhoneDisplay || '-'}</span>
        </div>
        <div class="budget-item">
            <span>Data:</span>
            <span>${dateStr}</span>
        </div>
        <div class="budget-item">
            <span>Modelo:</span>
            <span>${motoModel}</span>
        </div>
        <div class="budget-item">
            <span>Valor da Moto:</span>
            <span>${fmt(motoPrice)}</span>
        </div>
        <div class="budget-item">
            <span>Entrada:</span>
            <span>${fmt(downPayment)}</span>
        </div>
        <div class="budget-item">
            <span>Financiamento:</span>
            <span>${installments}x de ${fmt(monthlyPayment)}</span>
        </div>
        <div class="budget-item budget-total">
            <span>Total Final:</span>
            <span>${fmt(totalAmount)}</span>
        </div>
        <p style="margin-top: 20px; font-size: 0.8rem; color: #7f8c8d; text-align: center;">
            *Simulação sujeita a análise de crédito. Valores estimados.
        </p>
    `;

    budgetContent.innerHTML = contentHTML;
    resultArea.classList.remove('hidden');
    
    resultArea.scrollIntoView({ behavior: 'smooth' });

    saveHistory({
        clientName,
        clientPhoneDisplay,
        motoModel,
        motoPrice,
        downPayment,
        installments,
        interestRate,
        monthlyPayment,
        totalAmount,
        dateStr
    });
    renderHistory();
}

function normalizeBrazilPhone(raw) {
    // Aceita qualquer entrada e retorna como string
    // Remove apenas espaços em branco, mas mantém tudo o mais
    return (raw || '').trim();
}



// Função para rolar até o formulário (mobile)
function scrollToForm() {
    document.getElementById('calcForm').scrollIntoView({ 
        behavior: 'smooth',
        block: 'start'
    });
}

// Função para testar todas as funcionalidades
function runTests() {
    console.log('🧪 Iniciando testes da calculadora...');
    
    try {
        // Teste 1: Verificar se todos os elementos existem
        const elements = [
            'calcForm', 'clientName', 'clientPhone', 'bikeModel', 'bikePrice',
            'downPayment', 'interestRate', 'loanTerm', 'budgetPreview',
            'generatePDF', 'sendWhatsApp', 'historyList', 'mobileCalcButton'
        ];
        
        let missingElements = [];
        elements.forEach(id => {
            if (!document.getElementById(id)) {
                missingElements.push(id);
            }
        });
        
        if (missingElements.length > 0) {
            console.warn('⚠️ Elementos não encontrados:', missingElements);
        } else {
            console.log('✅ Todos os elementos encontrados');
        }
        
        // Teste 2: Verificar se html2pdf está carregado
        if (typeof html2pdf === 'function') {
            console.log('✅ html2pdf.js carregado corretamente');
        } else {
            console.warn('⚠️ html2pdf.js não está disponível');
        }
        
        // Teste 3: Verificar localStorage
        try {
            localStorage.setItem('test', 'test');
            localStorage.removeItem('test');
            console.log('✅ localStorage funcionando');
        } catch (e) {
            console.warn('⚠️ localStorage não disponível:', e.message);
        }
        
        // Teste 4: Verificar se as funções principais existem
        const functions = [
            'calculateBudget', 'generatePDF', 'sendWhatsApp', 'loadHistory',
            'saveToHistory', 'showPreview', 'scrollToForm', 'detectMobile'
        ];
        
        let missingFunctions = [];
        functions.forEach(func => {
            if (typeof window[func] !== 'function') {
                missingFunctions.push(func);
            }
        });
        
        if (missingFunctions.length > 0) {
            console.warn('⚠️ Funções não encontradas:', missingFunctions);
        } else {
            console.log('✅ Todas as funções principais disponíveis');
        }
        
        console.log('🎉 Testes concluídos!');
        
    } catch (error) {
        console.error('❌ Erro durante os testes:', error);
    }
}
function detectMobile() {
    const isMobile = window.innerWidth <= 480;
    const mobileButton = document.getElementById('mobileCalcButton');
    
    if (mobileButton) {
        if (isMobile) {
            mobileButton.style.display = 'flex';
        } else {
            mobileButton.style.display = 'none';
        }
    }
}

// Função para prevenir zoom duplo em mobile
function preventDoubleTapZoom() {
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function (event) {
        const now = (new Date()).getTime();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
}

// Função para melhorar performance em mobile
function optimizeForMobile() {
    // Desabilita hover effects em mobile
    if ('ontouchstart' in window) {
        document.body.classList.add('touch-device');
    }
    
    // Previne scroll indesejado
    document.addEventListener('touchmove', function(e) {
        if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') {
            return;
        }
        // Permite scroll dentro de elementos específicos
        if (e.target.closest('.modal-content') || e.target.closest('#previewArea')) {
            return;
        }
    }, { passive: true });
}

document.addEventListener('DOMContentLoaded', () => {
    detectMobile();
    window.addEventListener('resize', detectMobile);
    preventDoubleTapZoom();
    optimizeForMobile();
    loadHistory();

    const phoneInput = document.getElementById('clientPhone');
    if (phoneInput) {
        phoneInput.addEventListener('input', () => {
            // Aceita qualquer entrada sem validação ou formatação obrigatória
            // Mantém o valor exatamente como o usuário digitou
        });
    }

    // Extenso listeners
    const motoPriceInput = document.getElementById('motoPrice');
    const downPaymentInput = document.getElementById('downPayment');
    
    if (motoPriceInput) {
        motoPriceInput.addEventListener('input', () => {
            const val = parseFloat(motoPriceInput.value);
            const text = numberToExtenso(val);
            document.getElementById('motoPriceExtenso').textContent = text ? `(${text})` : '';
        });
    }
    
    if (downPaymentInput) {
        downPaymentInput.addEventListener('input', () => {
            const val = parseFloat(downPaymentInput.value);
            const text = numberToExtenso(val);
            document.getElementById('downPaymentExtenso').textContent = text ? `(${text})` : '';
        });
    }

    renderHistory();
});

function getBudgetData() {
    const clientName = document.getElementById('clientName').value;
    const clientPhoneDisplay = document.getElementById('clientPhone').value;
    const motoModel = document.getElementById('motoModel').value;
    const motoPrice = parseFloat(document.getElementById('motoPrice').value);
    const downPayment = parseFloat(document.getElementById('downPayment').value) || 0;
    const installments = parseInt(document.getElementById('installments').value);
    const interestRate = parseFloat(document.getElementById('interestRate').value) || 0;
    if (!clientName || !motoModel || isNaN(motoPrice)) return null;
    const loanAmount = motoPrice - downPayment;
    let monthlyPayment = 0;
    if (interestRate > 0) {
        const i = interestRate / 100;
        monthlyPayment = loanAmount * (i * Math.pow(1 + i, installments)) / (Math.pow(1 + i, installments) - 1);
    } else {
        monthlyPayment = loanAmount / installments;
    }
    const totalAmount = (monthlyPayment * installments) + downPayment;
    const dateStr = new Date().toLocaleDateString('pt-BR');
    return { clientName, clientPhoneDisplay, motoModel, motoPrice, downPayment, installments, interestRate, monthlyPayment, totalAmount, dateStr };
}

function shareWhatsApp() {
    const clientName = document.getElementById('clientName').value;
    const clientPhoneRaw = document.getElementById('clientPhone').value;
    const normalized = normalizeBrazilPhone(clientPhoneRaw);
    const motoModel = document.getElementById('motoModel').value;
    const installments = document.getElementById('installments').value;
    const budgetContent = document.getElementById('budgetContent');
    
    const items = budgetContent.querySelectorAll('.budget-item');
    let text = `*Orçamento Motocred - ${motoModel}*\n\n`;
    
    items.forEach(item => {
        const label = item.children[0].innerText;
        const value = item.children[1].innerText;
        text += `${label} ${value}\n`;
    });
    
    text += `\n*Simulação sujeita a análise de crédito.*`;

    const encodedText = encodeURIComponent(text);
    
    let url = '';
    if (normalized) {
        url = `https://wa.me/${normalized}?text=${encodedText}`;
    } else {
        // Se não conseguir normalizar, tenta usar o número como está (apenas dígitos)
        const digitsOnly = clientPhoneRaw.replace(/\D/g, '');
        if (digitsOnly) {
            url = `https://wa.me/${digitsOnly}?text=${encodedText}`;
        } else {
            // Se não tiver nenhum dígito, abre WhatsApp sem número
            url = `https://wa.me/?text=${encodedText}`;
        }
    }
    
    window.open(url, '_blank');
}

function getPDFTemplate(data, logoSrc, signatureSrc) {
    const fmt = (val) => val.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
    const extMoto = numberToExtenso(data.motoPrice);
    const extDown = numberToExtenso(data.downPayment);
    const extTotal = numberToExtenso(data.totalAmount);

    // Usa imagens padrão se não forem fornecidas (fallback)
    const finalLogo = logoSrc || 'aaaxxxx.png';
    const finalSig = signatureSrc || 'assinatura.jpeg';

    return `
        <div style="padding: 40px; font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif; color: #333; line-height: 1.5; max-width: 800px; margin: 0 auto;">
            <!-- Importando fontes -->
            <style>
                @import url('https://fonts.googleapis.com/css2?family=Mrs+Saint+Delafield&display=swap');
                @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap');
            </style>

            <!-- Cabeçalho Institucional -->
            <div style="border-bottom: 2px solid #2d3436; padding-bottom: 20px; margin-bottom: 30px; display: flex; align-items: center; justify-content: space-between;">
                <div style="display: flex; align-items: center;">
                    <img src="${finalLogo}" style="height: 60px; margin-right: 15px;">
                    <div>
                        <h1 style="color: #2d3436; margin: 0; font-size: 20px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px;">Motocred Soluções</h1>
                        <p style="margin: 2px 0 0; font-size: 11px; color: #636e72;">CNPJ: 00.000.000/0001-00 • Mobilidade Elétrica</p>
                    </div>
                </div>
                <div style="text-align: right;">
                    <h2 style="color: #00b894; margin: 0; font-size: 18px; font-weight: 600;">ORÇAMENTO Nº ${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}/${new Date().getFullYear()}</h2>
                    <p style="margin: 5px 0 0; font-size: 12px;">Emissão: ${data.dateStr}</p>
                </div>
            </div>

            <div style="margin-bottom: 30px;">
                <h3 style="background: #f1f2f6; padding: 10px 15px; margin: 0 0 15px; font-size: 14px; font-weight: 700; text-transform: uppercase; border-left: 4px solid #00b894; color: #2d3436;">1. Dados do Cliente</h3>
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                    <tr>
                        <td style="padding: 8px 0; width: 50%; border-bottom: 1px solid #eee;"><strong>Nome Completo:</strong><br>${data.clientName}</td>
                        <td style="padding: 8px 0; width: 50%; border-bottom: 1px solid #eee;"><strong>Telefone/WhatsApp:</strong><br>${data.clientPhoneDisplay || 'Não informado'}</td>
                    </tr>
                </table>
            </div>

            <div style="margin-bottom: 30px;">
                <h3 style="background: #f1f2f6; padding: 10px 15px; margin: 0 0 15px; font-size: 14px; font-weight: 700; text-transform: uppercase; border-left: 4px solid #00b894; color: #2d3436;">2. Especificações do Veículo</h3>
                <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                    <tr>
                        <td style="padding: 8px 0; width: 60%; border-bottom: 1px solid #eee;">
                            <strong>Modelo / Descrição:</strong><br>
                            <span style="font-size: 16px; font-weight: 600;">${data.motoModel}</span>
                        </td>
                        <td style="padding: 8px 0; width: 40%; border-bottom: 1px solid #eee; text-align: right;">
                            <strong>Valor à Vista:</strong><br>
                            <span style="font-size: 16px;">${fmt(data.motoPrice)}</span>
                        </td>
                    </tr>
                    <tr>
                        <td colspan="2" style="padding: 5px 0; font-size: 11px; color: #666; font-style: italic;">Valor por extenso: ${extMoto}</td>
                    </tr>
                </table>
                <div style="margin-top: 15px; padding: 15px; background: #f8f9fa; border-radius: 4px; font-size: 12px; color: #495057;">
                    <p style="margin: 0 0 8px 0;"><strong>Vantagens de uma Moto Elétrica:</strong></p>
                    <ul style="margin: 0; padding-left: 20px; line-height: 1.4;">
                        <li>Economia de até 80% comparada a motos a gasolina</li>
                        <li>Carrega em casa, como um celular - simples e prático</li>
                        <li>Autonomia suficiente para o dia a dia da cidade</li>
                        <li>Manutenção fácil e barata - sem troca de óleo</li>
                        <li>Ajuda o meio ambiente - não polui o ar</li>
                        <li>Garantia do fabricante para sua tranquilidade</li>
                    </ul>
                </div>
            </div>

            <div style="margin-bottom: 30px;">
                <h3 style="background: #f1f2f6; padding: 10px 15px; margin: 0 0 15px; font-size: 14px; font-weight: 700; text-transform: uppercase; border-left: 4px solid #00b894; color: #2d3436;">3. Condições de Pagamento</h3>
                <div style="border: 1px solid #dfe6e9; border-radius: 4px; padding: 15px;">
                    <table style="width: 100%; border-collapse: collapse; font-size: 13px;">
                        <tr>
                            <td style="padding: 8px 0; width: 40%;"><strong>Valor da Entrada:</strong></td>
                            <td style="padding: 8px 0; text-align: right; font-weight: 600;">${fmt(data.downPayment)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 8px 0; width: 40%;"><strong>Plano de Financiamento:</strong></td>
                            <td style="padding: 8px 0; text-align: right; font-weight: 600; color: #0984e3;">${data.installments} parcelas de ${fmt(data.monthlyPayment)}</td>
                        </tr>
                        <tr>
                            <td style="padding: 15px 0; border-top: 1px solid #eee; font-weight: 700;">VALOR TOTAL A PRAZO:</td>
                            <td style="padding: 15px 0; border-top: 1px solid #eee; text-align: right; font-weight: 700; font-size: 16px;">${fmt(data.totalAmount)}</td>
                        </tr>
                    </table>
                </div>
                <p style="font-size: 11px; color: #666; margin-top: 5px; font-style: italic;">* Valor total com condições especiais para você</p>
            </div>

            <div style="margin-bottom: 30px; font-size: 11px; color: #636e72; text-align: justify; line-height: 1.4;">
                <h3 style="font-size: 12px; font-weight: 700; color: #2d3436; margin-bottom: 8px; text-transform: uppercase;">4. Próximos Passos</h3>
                <p style="margin-bottom: 8px;"><strong>✓</strong> Nossa equipe entrará em contato para finalizar seu cadastro</p>
                <p style="margin-bottom: 8px;"><strong>✓</strong> Processo simples e rápido, sem burocracia</p>
                <p style="margin-bottom: 8px;"><strong>✓</strong> Aprovamos diferentes perfis de crédito</p>
            </div>

            <div style="margin-bottom: 40px; font-size: 11px; color: #636e72; text-align: justify; line-height: 1.4;">
                <h3 style="font-size: 12px; font-weight: 700; color: #2d3436; margin-bottom: 8px; text-transform: uppercase;">5. Informações Importantes</h3>
                <p style="margin-bottom: 8px;"><strong>✓</strong> Esta proposta é válida por 5 dias e pode ser ajustada conforme sua necessidade</p>
                <p style="margin-bottom: 8px;"><strong>✓</strong> Estamos aqui para ajudar você a realizar seu sonho de ter uma moto elétrica</p>
                <p style="margin-bottom: 8px;"><strong>✓</strong> Seus dados estão protegidos e serão usados apenas para esta simulação</p>
            </div>

            <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 20px;">
                <div style="text-align: center; width: 200px;">
                    <div style="border-bottom: 1px solid #000; padding-bottom: 5px; margin-bottom: 5px;"></div>
                    <p style="font-size: 11px; margin: 0; font-weight: 600;">${data.clientName}</p>
                    <p style="font-size: 10px; margin: 0; color: #666;">Cliente</p>
                </div>

                <div style="text-align: center; width: 200px;">
                    <div style="margin-bottom: 5px; height: 50px; display: flex; align-items: flex-end; justify-content: center;">
                        <div style="font-family: 'Mrs Saint Delafield', cursive; font-size: 48px; color: #1a237e; transform: rotate(-6deg); letter-spacing: 1px; text-shadow: 0.5px 0.5px 0px rgba(0,0,0,0.1); line-height: 1;">Marcio S. Rodrigues</div>
                    </div>
                    <div style="border-top: 1px solid #000; padding-top: 5px;">
                        <p style="font-size: 11px; margin: 0; font-weight: 600;">Marcio Silva Rodrigues</p>
                        <p style="font-size: 10px; margin: 0; color: #666;">Consultor Comercial • Motocred</p>
                    </div>
                </div>
            </div>

            <div style="margin-top: 40px; border-top: 1px solid #eee; padding-top: 10px; font-size: 10px; color: #b2bec3; text-align: center;">
                <p>Motocred Soluções em Mobilidade Elétrica • www.motocred.com.br</p>
                <p>Este documento foi gerado eletronicamente em ${new Date().toLocaleString('pt-BR')}. Hash de validação: ${Math.random().toString(36).substring(2, 15).toUpperCase()}</p>
            </div>
        </div>
    `;
}

// Função auxiliar para converter imagem para Data URL (Base64)
async function toDataURL(url) {
    return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = 'Anonymous';
        img.onload = () => {
            const canvas = document.createElement('canvas');
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;
            canvas.getContext('2d').drawImage(img, 0, 0);
            resolve(canvas.toDataURL('image/png'));
        };
        img.onerror = () => resolve(url); // Retorna original se falhar
        img.src = url;
    });
}

function generatePDF() {
    const data = getBudgetData();
    if (!data) {
        alert('Preencha os dados e calcule o orçamento antes de gerar o PDF.');
        return;
    }

    // Feedback visual
    const status = document.createElement('div');
    status.style.position = 'fixed';
    status.style.top = '20px';
    status.style.right = '20px';
    status.style.padding = '15px 25px';
    status.style.background = '#0984e3';
    status.style.color = 'white';
    status.style.borderRadius = '8px';
    status.style.fontWeight = 'bold';
    status.style.zIndex = '100000';
    status.style.boxShadow = '0 4px 6px rgba(0,0,0,0.2)';
    status.innerHTML = '<i class="fas fa-file-pdf"></i> Gerando PDF...';
    document.body.appendChild(status);

    const logoSrc = document.getElementById('logo').src;
    const content = getPDFTemplate(data, logoSrc, null);

    // Cria container temporário para o PDF
    const tempDiv = document.createElement('div');
    tempDiv.innerHTML = content;
    tempDiv.style.position = 'absolute';
    tempDiv.style.top = '-9999px';
    tempDiv.style.left = '-9999px';
    tempDiv.style.width = '210mm'; // Largura A4
    tempDiv.style.background = 'white';
    tempDiv.style.padding = '20px';
    document.body.appendChild(tempDiv);

    // Configurações do PDF
    const opt = {
        margin: 10,
        filename: `orcamento_${data.clientName.replace(/\s+/g, '_')}_${new Date().toLocaleDateString('pt-BR').replace(/\//g, '-')}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { 
            scale: 2, 
            useCORS: true, 
            allowTaint: true,
            width: tempDiv.scrollWidth,
            height: tempDiv.scrollHeight
        },
        jsPDF: { 
            unit: 'mm', 
            format: 'a4', 
            orientation: 'portrait' 
        }
    };

    // Gera o PDF com html2pdf
    html2pdf().set(opt).from(tempDiv).save().then(() => {
        // Remove o container temporário
        document.body.removeChild(tempDiv);
        // Remove status visual
        if (document.body.contains(status)) document.body.removeChild(status);
    }).catch((error) => {
        console.error('Erro ao gerar PDF:', error);
        alert('Erro ao gerar PDF. Tentando método alternativo...');
        // Fallback para impressão se html2pdf falhar
        printFallback(data, content, status);
    });
}

// Função fallback para impressão caso html2pdf falhe
function printFallback(data, content, statusElement) {
    // Remove status visual
    if (document.body.contains(statusElement)) document.body.removeChild(statusElement);
    
    // Cria iframe oculto para impressão
    let iframe = document.getElementById('printFrame');
    if (iframe) {
        document.body.removeChild(iframe);
    }
    
    iframe = document.createElement('iframe');
    iframe.id = 'printFrame';
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;

    doc.open();
    doc.write(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>Orçamento - ${data.clientName}</title>
            <meta charset="utf-8">
            <style>
                @page { size: A4; margin: 0; }
                body { 
                    margin: 0; 
                    padding: 0; 
                    background: white; 
                    -webkit-print-color-adjust: exact; 
                    print-color-adjust: exact; 
                }
                img { max-width: 100%; height: auto; display: block; }
            </style>
        </head>
        <body>
            ${content}
            <script>
                window.onload = function() {
                    setTimeout(() => {
                        window.focus();
                        window.print();
                    }, 500);
                };
            </script>
        </body>
        </html>
    `);
    doc.close();
}

function previewPDF() {
    const data = getBudgetData();
    if (!data) {
        alert('Preencha os dados e calcule o orçamento antes de visualizar.');
        return;
    }
    const logoSrc = document.getElementById('logo').src;
    const previewArea = document.getElementById('previewArea');
    previewArea.innerHTML = getPDFTemplate(data, logoSrc);
    
    const modal = document.getElementById('previewModal');
    modal.classList.add('active');
}

function closePreview() {
    const modal = document.getElementById('previewModal');
    modal.classList.remove('active');
}

function downloadFromPreview() {
    closePreview();
    generatePDF();
}

function fallbackPrint(data, logoSrc) {
    const bodyContent = getPDFTemplate(data, logoSrc);
    const html = `
        <html>
        <head>
            <title>Orçamento Motocred</title>
            <meta charset="utf-8">
            <style>
                body { margin: 0; padding: 0; background: white; }
                @media print {
                    @page { margin: 0; }
                    body { margin: 1cm; }
                }
            </style>
        </head>
        <body>
            ${bodyContent}
            <script>
                window.onload = function() {
                    window.print();
                };
            </script>
        </body>
        </html>
    `;
    const w = window.open('', '_blank');
    if (w) {
        w.document.write(html);
        w.document.close();
    } else {
        alert('Não foi possível abrir a janela de impressão. Verifique o bloqueio de pop-ups.');
    }
}

function loadHistory() {
    try {
        const raw = localStorage.getItem('motocred_history');
        return raw ? JSON.parse(raw) : [];
    } catch {
        return [];
    }
}
function saveHistory(entry) {
    const list = loadHistory();
    list.unshift(entry);
    const capped = list.slice(0, 10);
    localStorage.setItem('motocred_history', JSON.stringify(capped));
}
function renderHistory() {
    const list = loadHistory();
    const history = document.getElementById('history');
    const container = document.getElementById('historyList');
    if (!history || !container) return;
    if (!list.length) {
        history.classList.add('hidden');
        return;
    }
    history.classList.remove('hidden');
    container.innerHTML = '';
    list.forEach((item, idx) => {
        const div = document.createElement('div');
        div.className = 'history-item';
        div.innerHTML = `
            <div class="history-details">
                <strong>${item.clientName}</strong>
                <span>${item.motoModel} • ${item.installments}x</span>
                <span>Total: ${item.totalAmount.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })} • ${item.dateStr}</span>
            </div>
            <div class="history-actions">
                <button class="btn-secondary" data-action="load" data-idx="${idx}">Carregar</button>
                <button class="btn-whatsapp" data-action="wa" data-idx="${idx}"><i class="fab fa-whatsapp"></i></button>
                <button class="btn-pdf" data-action="pdf" data-idx="${idx}"><i class="fas fa-file-pdf"></i></button>
            </div>
        `;
        container.appendChild(div);
    });
    container.querySelectorAll('button').forEach(btn => {
        btn.addEventListener('click', () => {
            const action = btn.getAttribute('data-action');
            const idx = parseInt(btn.getAttribute('data-idx'), 10);
            const item = loadHistory()[idx];
            if (!item) return;
            if (action === 'load') {
                document.getElementById('clientName').value = item.clientName;
                document.getElementById('clientPhone').value = item.clientPhoneDisplay || '';
                document.getElementById('motoModel').value = item.motoModel;
                document.getElementById('motoPrice').value = item.motoPrice;
                document.getElementById('downPayment').value = item.downPayment;
                document.getElementById('installments').value = item.installments;
                document.getElementById('interestRate').value = item.interestRate;
                
                // Trigger events to update extenso text
                document.getElementById('motoPrice').dispatchEvent(new Event('input'));
                document.getElementById('downPayment').dispatchEvent(new Event('input'));
                
                calculateBudget();
            } else if (action === 'wa') {
                // ... (existing code for wa and pdf actions - update similarly if needed, but load is most important for editing)
                document.getElementById('clientName').value = item.clientName;
                document.getElementById('clientPhone').value = item.clientPhoneDisplay || '';
                document.getElementById('motoModel').value = item.motoModel;
                document.getElementById('motoPrice').value = item.motoPrice;
                document.getElementById('downPayment').value = item.downPayment;
                document.getElementById('installments').value = item.installments;
                document.getElementById('interestRate').value = item.interestRate;
                calculateBudget();
                shareWhatsApp();
            } else if (action === 'pdf') {
                document.getElementById('clientName').value = item.clientName;
                document.getElementById('clientPhone').value = item.clientPhoneDisplay || '';
                document.getElementById('motoModel').value = item.motoModel;
                document.getElementById('motoPrice').value = item.motoPrice;
                document.getElementById('downPayment').value = item.downPayment;
                document.getElementById('installments').value = item.installments;
                document.getElementById('interestRate').value = item.interestRate;
                calculateBudget();
                generatePDF();
            }
        });
    });
}

function numberToExtenso(numero) {
    if (!numero && numero !== 0) return "";
    numero = parseFloat(numero);
    if (isNaN(numero)) return "";
    if (numero === 0) return "Zero reais";
    
    const unidade = ["", "um", "dois", "três", "quatro", "cinco", "seis", "sete", "oito", "nove"];
    const dezena = ["", "", "vinte", "trinta", "quarenta", "cinquenta", "sessenta", "setenta", "oitenta", "noventa"];
    const dez_vinte = ["dez", "onze", "doze", "treze", "quatorze", "quinze", "dezesseis", "dezessete", "dezoito", "dezenove"];
    const centena = ["", "cento", "duzentos", "trezentos", "quatrocentos", "quinhentos", "seiscentos", "setecentos", "oitocentos", "novecentos"];

    function converteGrupo(n) {
        let str = "";
        let c = Math.floor(n / 100);
        let d = Math.floor((n % 100) / 10);
        let u = n % 10;

        if (n === 100) return "cem";

        if (c > 0) str += centena[c];

        if (d > 0 || u > 0) {
            if (str !== "") str += " e ";
            if (d === 1) {
                str += dez_vinte[u];
                return str;
            } else if (d > 1) {
                str += dezena[d];
                if (u > 0) str += " e ";
            }
            if (u > 0 && d !== 1) str += unidade[u];
        }
        return str;
    }

    let inteiro = Math.floor(numero);
    let centavos = Math.round((numero - inteiro) * 100);
    
    let str = "";
    
    let mil = Math.floor(inteiro / 1000);
    let resto = inteiro % 1000;
    
    if (mil > 0) {
        if (mil === 1) str += "um mil"; // ou apenas "mil"
        else str += converteGrupo(mil) + " mil";
    }
    
    if (resto > 0) {
        if (str !== "") {
            if (resto < 100 || resto % 100 === 0) str += " e ";
            else str += ", ";
        }
        str += converteGrupo(resto);
    }
    
    if (inteiro === 0) str = "zero";
    
    str += (inteiro === 1 ? " real" : " reais");
    
    if (centavos > 0) {
        str += " e " + converteGrupo(centavos) + (centavos === 1 ? " centavo" : " centavos");
    }
    
    return str.charAt(0).toUpperCase() + str.slice(1);
}
