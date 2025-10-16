
var vida = 1;
var altura = 0;
var largura = 0;
var tempo = 15;

// Moedas e poderes
var chapeus = parseInt(localStorage.getItem('chapeus')) || 0;
var vidasExtras = parseInt(localStorage.getItem('vidasExtras')) || 0;
var poderAtraso = localStorage.getItem('poderAtraso') === 'true';
var temaSelecionado = localStorage.getItem('tema') || 'padrao';

// Tempo base entre surgimento dos chapéus
var criaMosquitoTempo = 1500;

// Ajusta conforme o nível
var nivel = localStorage.getItem('nivelJogo');
if (nivel === 'dificil') criaMosquitoTempo = 1000;
else if (nivel === 'chucknorris') criaMosquitoTempo = 750;

// aplica o poder de atraso
if (poderAtraso) {
    criaMosquitoTempo += 500; // chapéus aparecem mais devagar
}


function ajustaTamanhoPalcoJogo() {
    altura = window.innerHeight;
    largura = window.innerWidth;
}
ajustaTamanhoPalcoJogo();


// aplicar o tema
function aplicarTema() {
    switch (temaSelecionado) {
        case 'praia':
            document.body.style.backgroundImage = "url('img/fundo_praia.jpg')";
            break;
        case 'noite':
            document.body.style.backgroundImage = "url('img/fundo_noite.jpg')";
            break;
        default:
            document.body.style.backgroundImage = "url('img/fundo_padrao.jpg')";
    }
    document.body.style.backgroundSize = 'cover';
    document.body.style.backgroundRepeat = 'no-repeat';
    document.body.style.backgroundPosition = 'center';
}
aplicarTema();


// MOSTRAR CORAÇÕES EXTRAS

function adicionarCoraçõesExtras() {
    const painelVidas = document.querySelector('.vidas');

    // adiciona novos corações conforme o número de vidas extras
    for (let i = 4; i <= 3 + vidasExtras; i++) {
        let novoCoracao = document.createElement('img');
        novoCoracao.id = 'v' + i;
        novoCoracao.src = 'img/coracao_cheio.png';
        painelVidas.appendChild(novoCoracao);
    }
}
adicionarCoraçõesExtras();


function posicaoRandomica() {
    // remove o chapéu anterior se não foi clicado
    if (document.getElementById('mosquito')) {
        document.getElementById('mosquito').remove();

        if (vida > 3 + vidasExtras) {
            window.location.href = 'gameover.html';
        } else {
            document.getElementById('v' + vida).src = "img/coracao_vazio.png";
            vida++;
        }
    }

    // define posição aleatória
    var posicaoX = Math.floor(Math.random() * largura) - 90;
    var posicaoY = Math.floor(Math.random() * altura) - 90;
    posicaoX = posicaoX < 0 ? 0 : posicaoX;
    posicaoY = posicaoY < 0 ? 0 : posicaoY;

    // cria o chapéu clicável
    var chapeu = document.createElement('img');
    chapeu.src = 'img/chapeu.png';
    chapeu.className = tamanhoAleatorio() + ' ' + ladoAleatorio();
    chapeu.style.left = posicaoX + 'px';
    chapeu.style.top = posicaoY + 'px';
    chapeu.style.position = 'absolute';
    chapeu.id = 'mosquito';
    chapeu.style.cursor = 'pointer';
    document.body.appendChild(chapeu);


    chapeu.onclick = function () {
        const x = this.style.left;
        const y = this.style.top;

        // remove o chapéu
        this.remove();

        // cria a imagem de explosão
        const explosao = document.createElement('img');
        explosao.src = "img/shooting.png"; 
        explosao.style.position = 'absolute';
        explosao.style.left = x;
        explosao.style.top = y;
        explosao.style.width = '100px';
        explosao.style.pointerEvents = 'none'; // não interfere com cliques
        document.body.appendChild(explosao);

        // remove a explosão após 500 ms
        setTimeout(() => explosao.remove(), 500);

     
        chapeus++;
        localStorage.setItem('chapeus', chapeus);
        document.getElementById('moscas_mortas').innerHTML = chapeus;
    };
}

//tamanho dos mosquitos

function tamanhoAleatorio() {
    var classe = Math.floor(Math.random() * 3);
    switch (classe) {
        case 0: return 'mosquito1';
        case 1: return 'mosquito2';
        case 2: return 'mosquito3';
    }
}

function ladoAleatorio() {
    var classe = Math.floor(Math.random() * 2);
    return classe === 0 ? 'ladoA' : 'ladoB';
}

// cronômetro

var cronometro = setInterval(function () {
    tempo -= 1;
    if (tempo < 0) {
        clearInterval(cronometro);
        window.location.href = 'vitoria.html';
    } else {
        document.getElementById('cronometro').innerHTML = tempo;
    }
}, 1000);
