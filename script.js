// --- DADOS DOS PRODUTOS (LOBÃO SETUPS) ---
const produtos = [
    // PROCESSADORES (CPU)
    { id: 1, nome: "Intel Core i3-12100F", categoria: "cpu", preco: 600, watts: 60, img: "https://placehold.co/300x300/18181b/FFF?text=Core+i3" },
    { id: 2, nome: "AMD Ryzen 5 5600", categoria: "cpu", preco: 850, watts: 65, img: "https://placehold.co/300x300/18181b/FFF?text=Ryzen+5" },
    { id: 3, nome: "Intel Core i5-13400", categoria: "cpu", preco: 1400, watts: 80, img: "https://placehold.co/300x300/18181b/FFF?text=Core+i5" },
    { id: 4, nome: "AMD Ryzen 7 5800X3D", categoria: "cpu", preco: 2100, watts: 105, img: "https://placehold.co/300x300/18181b/FFF?text=Ryzen+7" },

    // PLACAS-MÃE (MOBO)
    { id: 50, nome: "Gigabyte H610M (Intel)", categoria: "placa-mae", preco: 500, watts: 30, img: "https://placehold.co/300x300/18181b/FFF?text=H610M" },
    { id: 51, nome: "MSI B550M Pro (AMD)", categoria: "placa-mae", preco: 750, watts: 35, img: "https://placehold.co/300x300/18181b/FFF?text=B550M" },
    { id: 52, nome: "Asus TUF B760 Plus (Intel)", categoria: "placa-mae", preco: 1200, watts: 45, img: "https://placehold.co/300x300/18181b/FFF?text=TUF+B760" },
    { id: 53, nome: "Asus ROG Strix X570 (AMD)", categoria: "placa-mae", preco: 1800, watts: 60, img: "https://placehold.co/300x300/18181b/FFF?text=ROG+X570" },

    // PLACAS DE VÍDEO (GPU)
    { id: 10, nome: "Radeon RX 6600 8GB", categoria: "gpu", preco: 1350, watts: 130, img: "https://placehold.co/300x300/18181b/FFF?text=RX+6600" },
    { id: 11, nome: "RTX 4060 8GB", categoria: "gpu", preco: 1850, watts: 115, img: "https://placehold.co/300x300/18181b/FFF?text=RTX+4060" },
    { id: 12, nome: "RTX 4070 Ti 12GB", categoria: "gpu", preco: 5500, watts: 285, img: "https://placehold.co/300x300/18181b/FFF?text=RTX+4070Ti" },
    
    // MEMÓRIA RAM
    { id: 20, nome: "Kingston 8GB DDR4", categoria: "ram", preco: 150, watts: 5, img: "https://placehold.co/300x300/18181b/FFF?text=8GB+DDR4" },
    { id: 21, nome: "XPG 16GB (2x8) DDR4", categoria: "ram", preco: 300, watts: 10, img: "https://placehold.co/300x300/18181b/FFF?text=16GB+DDR4" },
    { id: 22, nome: "Corsair 32GB DDR5", categoria: "ram", preco: 850, watts: 15, img: "https://placehold.co/300x300/18181b/FFF?text=32GB+DDR5" },

    // ARMAZENAMENTO
    { id: 30, nome: "SSD Kingston 500GB", categoria: "armazenamento", preco: 250, watts: 5, img: "https://placehold.co/300x300/18181b/FFF?text=SSD+500" },
    { id: 31, nome: "SSD NVMe 1TB", categoria: "armazenamento", preco: 420, watts: 5, img: "https://placehold.co/300x300/18181b/FFF?text=SSD+1TB" },

    // FONTES (Watts = Capacidade)
    { id: 40, nome: "Fonte 500W Bronze", categoria: "fonte", preco: 300, watts: 500, img: "https://placehold.co/300x300/18181b/FFF?text=PSU+500W" },
    { id: 41, nome: "Fonte 650W Gold", categoria: "fonte", preco: 550, watts: 650, img: "https://placehold.co/300x300/18181b/FFF?text=PSU+650W" },
    { id: 42, nome: "Fonte 850W Gold", categoria: "fonte", preco: 850, watts: 850, img: "https://placehold.co/300x300/18181b/FFF?text=PSU+850W" },

    // PERIFÉRICOS
    { id: 60, nome: "Monitor Gamer 24' 144Hz", categoria: "perifericos", preco: 900, watts: 35, img: "https://placehold.co/300x300/18181b/FFF?text=Monitor+144Hz" },
    { id: 61, nome: "Teclado Mecânico Redragon", categoria: "perifericos", preco: 250, watts: 0, img: "https://placehold.co/300x300/18181b/FFF?text=Teclado" },
    { id: 62, nome: "Mouse Logitech G203", categoria: "perifericos", preco: 180, watts: 0, img: "https://placehold.co/300x300/18181b/FFF?text=Mouse" },
    { id: 63, nome: "Headset HyperX Cloud", categoria: "perifericos", preco: 350, watts: 0, img: "https://placehold.co/300x300/18181b/FFF?text=Headset" },
];

let carrinho = [];

// --- INICIALIZAÇÃO ---
window.onload = () => {
    filtrar('todos');
};

// --- FUNÇÕES DE RENDERIZAÇÃO ---
function filtrar(categoria) {
    const grid = document.getElementById('grid-produtos');
    grid.innerHTML = ''; 

    document.querySelectorAll('.btn-filter').forEach(btn => btn.classList.remove('active'));
    
    // Ativa a aba correta
    const botoes = document.querySelectorAll('.btn-filter');
    for (let btn of botoes) {
        if(btn.getAttribute('onclick').includes(categoria)) {
            btn.classList.add('active');
            break;
        }
    }

    const lista = categoria === 'todos' ? produtos : produtos.filter(p => p.categoria === categoria);

    lista.forEach(p => {
        let iconeInfo = '<i class="fa-solid fa-plug"></i>';
        let textoInfo = `Consumo: ${p.watts}W`;

        if (p.categoria === 'fonte') {
            iconeInfo = '<i class="fa-solid fa-bolt"></i>';
            textoInfo = `Capacidade: ${p.watts}W`;
        } else if (p.categoria === 'perifericos') {
            iconeInfo = '<i class="fa-solid fa-gamepad"></i>';
            textoInfo = 'Periférico';
        }

        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${p.img}" alt="${p.nome}" class="card-img">
            <h3>${p.nome}</h3>
            <div class="card-spec">${iconeInfo} ${textoInfo}</div>
            <div class="card-price">R$ ${p.preco.toLocaleString('pt-BR', {minimumFractionDigits: 2})}</div>
            <button class="btn-add" onclick="adicionar(${p.id})">
                Comprar
            </button>
        `;
        grid.appendChild(card);
    });
}

// --- LÓGICA DO CARRINHO ---
function adicionar(id) {
    const item = produtos.find(p => p.id === id);
    
    // Verificação de Unicidade: Mantemos apenas para não bugar a lógica do PC completo, 
    // mas se quiser remover essa parte, pode comprar 2 CPUs sem problemas.
    // Vamos manter apenas para Fonte e Placa-mãe para evitar confusão visual na barra de energia.
    const categoriasUnicas = ['fonte', 'placa-mae']; 
    
    if (categoriasUnicas.includes(item.categoria)) {
        const jaTem = carrinho.find(p => p.categoria === item.categoria);
        if (jaTem) {
            mostrarToast(`Você já tem um item de ${item.categoria.toUpperCase()}. Remova o anterior se quiser trocar.`, 'erro');
            return;
        }
    }

    carrinho.push(item);
    atualizarCarrinho();
    mostrarToast(`${item.nome} adicionado!`, 'sucesso');
}

function remover(index) {
    carrinho.splice(index, 1);
    atualizarCarrinho();
}

function limparCarrinho() {
    carrinho = [];
    atualizarCarrinho();
}

function atualizarCarrinho() {
    const lista = document.getElementById('lista-carrinho');
    lista.innerHTML = '';

    let totalPreco = 0;
    let consumoTotal = 0;
    let capacidadeFonte = 0;

    if (carrinho.length === 0) {
        lista.innerHTML = `
            <div class="empty-state">
                <i class="fa-solid fa-ghost"></i>
                <p>Carrinho vazio.</p>
            </div>`;
    } else {
        carrinho.forEach((item, index) => {
            totalPreco += item.preco;

            if (item.categoria === 'fonte') {
                capacidadeFonte = item.watts;
            } else {
                consumoTotal += item.watts;
            }

            const div = document.createElement('div');
            div.className = 'cart-item';
            div.innerHTML = `
                <div>
                    <b>${item.nome}</b><br>
                    <small>R$ ${item.preco.toLocaleString('pt-BR')}</small>
                </div>
                <i class="fa-solid fa-trash remove-item" onclick="remover(${index})"></i>
            `;
            lista.appendChild(div);
        });
    }

    // Só adiciona margem de segurança se tiver CPU ou GPU (evita somar watts se for só mouse)
    const temPecasPesadas = carrinho.some(i => ['cpu', 'gpu', 'placa-mae'].includes(i.categoria));
    if (temPecasPesadas && consumoTotal > 0) {
        consumoTotal += 40; 
    }

    document.getElementById('preco-total').innerText = totalPreco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'});
    document.getElementById('watts-consumo').innerText = consumoTotal + "W";
    document.getElementById('watts-fonte').innerText = capacidadeFonte + "W";

    atualizarBarraEnergia(consumoTotal, capacidadeFonte);
}

function atualizarBarraEnergia(consumo, fonte) {
    const bar = document.getElementById('energy-bar');
    const statusText = document.getElementById('energy-status');

    if (fonte === 0) {
        bar.style.width = '0%';
        bar.style.backgroundColor = '#333';
        
        // Se tiver consumo mas não tiver fonte, muda o texto, mas não erro vermelho
        if (consumo > 0) {
            statusText.innerText = "Sem fonte selecionada.";
            statusText.className = "status-text neutral";
        } else {
            statusText.innerText = "Aguardando...";
            statusText.className = "status-text neutral";
        }
        
    } else {
        const porcentagem = (consumo / fonte) * 100;
        bar.style.width = Math.min(porcentagem, 100) + '%';

        if (consumo > fonte) {
            bar.style.backgroundColor = '#ef4444'; // Vermelho
            statusText.innerText = "⚠️ SOBRECARGA!";
            statusText.className = "status-text danger";
        } else if (porcentagem > 90) {
            bar.style.backgroundColor = '#f97316'; // Laranja
            statusText.innerText = "⚠️ No limite!";
            statusText.className = "status-text danger";
        } else {
            bar.style.backgroundColor = '#22c55e'; // Verde
            statusText.innerText = "✅ Energia Estável";
            statusText.className = "status-text ok";
        }
    }
}

// --- NOVA LÓGICA DE FINALIZAÇÃO (FLEXÍVEL) ---
function finalizarCompra() {
    const consumo = parseInt(document.getElementById('watts-consumo').innerText);
    const fonte = parseInt(document.getElementById('watts-fonte').innerText);
    const preco = document.getElementById('preco-total').innerText;

    if (carrinho.length === 0) {
        mostrarToast("O carrinho está vazio!", "erro");
        return;
    }

    // Verifica se existem peças que consomem energia (ex: CPU, GPU)
    const temPecasConsumidoras = carrinho.some(i => ['cpu', 'gpu', 'placa-mae'].includes(i.categoria));
    
    // CASO 1: Tem fonte e ela não aguenta
    if (fonte > 0 && consumo > fonte) {
        mostrarToast("ERRO: A fonte selecionada não aguenta as peças!", "erro");
        return; // Aqui bloqueia porque é perigoso
    }

    // CASO 2: Tem peças pesadas, mas NÃO tem fonte (Compra avulsa)
    if (temPecasConsumidoras && fonte === 0) {
        // Pergunta ao usuário se ele quer continuar mesmo assim
        let confirmar = confirm(`ATENÇÃO:\nVocê selecionou peças que consomem energia (${consumo}W), mas não incluiu uma Fonte no pedido.\n\nDeseja confirmar a compra avulsa? (Assumimos que você já tenha uma fonte).`);
        
        if (!confirmar) {
            return; // Usuário cancelou
        }
    }

    // Se passou pelas verificações (ou usuário confirmou a compra avulsa)
    alert(`PEDIDO CONFIRMADO COM SUCESSO!\n\nItens: ${carrinho.length}\nTotal: ${preco}\n\nObrigado por escolher a Lobão Setups!`);
    limparCarrinho();
}

// --- UTILS ---
function mostrarToast(mensagem, tipo) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.style.borderColor = tipo === 'erro' ? '#ef4444' : '#22c55e';
    
    const icone = tipo === 'erro' ? '<i class="fa-solid fa-circle-xmark" style="color:#ef4444"></i>' : '<i class="fa-solid fa-check-circle" style="color:#22c55e"></i>';
    
    toast.innerHTML = `${icone} <span>${mensagem}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}