// ===== Carrinho de compras - Divine Scent =====
var carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];

var botaoCarrinho = document.getElementById('cart-button');
var contador = document.getElementById('cart-count');
var gaveta = document.getElementById('cart-drawer');
var fundo = document.getElementById('cart-overlay');
var listaItens = document.getElementById('cart-items');
var rodape = document.getElementById('cart-footer');
var totalTexto = document.getElementById('cart-total');

function textoParaNumero(texto) {
    texto = texto.replace('R$', '').replace('.', '').replace(',', '.');
    return parseFloat(texto);
}

function formatarPreco(numero) {
    return numero.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

function salvarCarrinho() {
    localStorage.setItem('carrinho', JSON.stringify(carrinho));
}


// ----- Funcoes do carrinho -----

function adicionarAoCarrinho(nome, preco, imagem) {
    // Ve se o perfume ja esta no carrinho
    for (var i = 0; i < carrinho.length; i++) {
        if (carrinho[i].nome === nome) {
            carrinho[i].quantidade = carrinho[i].quantidade + 1;
            atualizarCarrinho();
            return;
        }
    }

    carrinho.push({ nome: nome, preco: preco, imagem: imagem, quantidade: 1 });
    atualizarCarrinho();
}

function mudarQuantidade(posicao, mudanca) {
    carrinho[posicao].quantidade = carrinho[posicao].quantidade + mudanca;

    if (carrinho[posicao].quantidade <= 0) {
        carrinho.splice(posicao, 1);
    }
    atualizarCarrinho();
}

function removerItem(posicao) {
    carrinho.splice(posicao, 1);
    atualizarCarrinho();
}

function esvaziarCarrinho() {
    carrinho = [];
    atualizarCarrinho();
}

function finalizarCompra() {
    var total = 0;
    for (var i = 0; i < carrinho.length; i++) {
        total = total + carrinho[i].preco * carrinho[i].quantidade;
    }

    alert('Compra de ' + formatarPreco(total) + ' finalizada! Obrigado!');
    esvaziarCarrinho();
    fecharCarrinho();
}


// ----- Mostrar o carrinho na tela -----

function atualizarCarrinho() {
    salvarCarrinho();

    var totalItens = 0;
    var totalPreco = 0;
    var html = '';

    for (var i = 0; i < carrinho.length; i++) {
        var item = carrinho[i];
        totalItens = totalItens + item.quantidade;
        totalPreco = totalPreco + item.preco * item.quantidade;

        html = html +
            '<div class="cart-item">' +
                '<img src="' + item.imagem + '" alt="" />' +
                '<div class="cart-item-info">' +
                    '<p class="cart-item-name">' + item.nome + '</p>' +
                    '<p class="cart-item-price">' + formatarPreco(item.preco) + '</p>' +
                    '<div class="cart-item-qty">' +
                        '<button type="button" onclick="mudarQuantidade(' + i + ', -1)">-</button>' +
                        '<span>' + item.quantidade + '</span>' +
                        '<button type="button" onclick="mudarQuantidade(' + i + ', 1)">+</button>' +
                    '</div>' +
                '</div>' +
                '<button type="button" class="cart-item-remove" onclick="removerItem(' + i + ')">&times;</button>' +
            '</div>';
    }

    // Numero em cima da sacola
    contador.textContent = totalItens;
    contador.hidden = (totalItens === 0);

    // Lista de itens e total
    if (carrinho.length === 0) {
        listaItens.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.</p>';
        rodape.hidden = true;
    } else {
        listaItens.innerHTML = html;
        rodape.hidden = false;
        totalTexto.textContent = formatarPreco(totalPreco);
    }
}

function abrirCarrinho() {
    gaveta.classList.add('open');
    fundo.classList.add('open');
}

function fecharCarrinho() {
    gaveta.classList.remove('open');
    fundo.classList.remove('open');
}


// ----- Ponteiros -----
var botoesComprar = document.querySelectorAll('.buy-button');

for (var i = 0; i < botoesComprar.length; i++) {
    botoesComprar[i].addEventListener('click', function () {
        var produto = this.parentElement;
        var nome = produto.querySelector('.product-name').textContent;
        var preco = textoParaNumero(produto.querySelector('.product-price').textContent);
        var imagem = produto.querySelector('img').getAttribute('src');

        adicionarAoCarrinho(nome, preco, imagem);
    });
}

botaoCarrinho.addEventListener('click', abrirCarrinho);
fundo.addEventListener('click', fecharCarrinho);
document.getElementById('cart-close').addEventListener('click', fecharCarrinho);
document.getElementById('cart-clear').addEventListener('click', esvaziarCarrinho);
document.getElementById('cart-checkout').addEventListener('click', finalizarCompra);

// Mostra o carrinho quando a pagina carrega
atualizarCarrinho();
