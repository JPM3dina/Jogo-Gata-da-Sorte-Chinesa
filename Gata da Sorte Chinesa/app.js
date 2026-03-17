let listaDeNumerosSorteados = [];
let mensagemChinesaDePrimeira = [
    'Grandes realizações estão por vir na sua trajetória!',
    'Sua determinação será sua maior aliada no sucesso!',
    'O sol brilhará intensamente sobre os seus projetos!',
    'A fortuna sorri para quem age com ousadia!',
    'Prepare-se: a vitória está mais perto do que imagina!',
    'O vencedor está dentro de você!',
    'Sorte é estar pronto quando a oportunidade vem!',
    'Se você pode sonhar, você pode realizar!',
    'O futuro pertence a quem o constrói!',
    'Acredite, realize, conquiste!'];
let mensagemChinesaNaoDePrimeira = [
    'A persistência realiza o impossível!',
    'Gotas de água perfuram a pedra, não pela força, mas pela persistência!',
    'Sem a oposição do vento, a pipa não consegue subir!',
    'Caia infinitas vezes, levante-se sempre!',
    'A sabedoria vem de viver, tentar e aprender!',
    'Não se preocupe com crescimento lento, preocupe-se apenas em não parar!',
    'Uma jornada de mil milhas começa com um único passo!',
    'Quem levanta montanhas começa carregando pedras pequenas!',
    'Nossa maior glória não está em nunca cair, mas em levantar-se cada vez que caímos!',
    'A paciência é uma virtude que se adquire com a prática!'];
let mensagemChuteMuitoPerto = [
    'Quase lá! Só mais um passo!',
    'Tá quase queimando! Só mais um passinho!',
    'Por um triz! Mais uma tentativa!',
    'Passou raspando! Tente de novo!',
    'Foi por muito pouco! Mais uma tentativa!',
    'Chegou pertinho! Só mais um passinho!',    
    'Só falta um detalhe! Tente de novo!',
    'A um passo da resposta! Tente de novo!',
    'Bateu na trave! Mais uma tentativa!',
    'Por um fio! Tente de novo!',
    'Agora é só descobrir! Só mais um passo!'];
let mensagemChutePerto = [
    'Quase, falta pouco! Só mais alguns passos!',
    'Tá esquentando! Mais algumas tentativas e quem sabe você descobre!',
    'Sinto que a resposta está a alguns passos! Tente de novo!',
    'O mistério está prestes a ser desvendado! Tente de novo!',
    'A resposta está na ponta dos dedos! Só mais algumas tentativas!',
    'Tem um cheirinho de número da sorte no ar! Tente de novo!',    
    'Já consegue sentir o sabor da vitória?! Só mais algumas tentativas!',
    'Seu número da sorte está se revelando! Tente de novo!',
    'Siga sua intuição novamente! Assim só precisará de mais algumas tentativas!',
    'Já consegue ver o contorno do seu número da sorte?! Só mais alguns passos!',
    'Tá ficando mais claro! Só mais alguns passos!'];
let mensagemChuteLonge = [
    'Não está muito longe, mas também não está perto! Continue tentando!',
    'Aguente firme! Tente outra vez!',
    'Chegar perto é o primeiro passo para acertar! Continue caminhando!',
    'Foi um palpite razoável, agora refina! Tente de novo!',
    'Longe dos olhos, mas perto do coração! Continue tentando!',
    'Mesmo quando o caminho parece distante, continue caminhando!',    
    'Continue, mesmo que pareça longe! Tente outra vez!',
    'O próximo passo é sempre mais importante que o anterior! Continue caminhando!',
    'Sua força aparece quando você pensa em desistir! Tente de novo!',
    'Nada muda se você parar agora! Tente outra vez!',
    'Não desista! Só vencem as batalhas os que não desistem! Continue tentando!'];
let mensagemChuteMuitoLonge = [
    'Nem com um telescópio você chegaria perto! Continue tentando!',
    'Você e seu número da sorte estão em continentes diferentes! Vai tentando!',
    'Tá tão longe que precisa de passaporte para descobrir! Tente de novo!',
    'Que frio! Tá congelando! Tente de novo!',
    'Acho que você está tentando adivinhar a senha do Wi-Fi do vizinho! Vai tentando!',
    'Está tão frio que vi um pinguim passando por aqui! Continue tentando!',    
    'Sinto um ventinho polar vindo desse palpite! Tente de novo!',
    'Se der mais um passo nessa direção, você sai do mapa! Tente outro caminho!',
    'A distância entre seu palpite e seu número da sorte é de aproximadamente o infinito! Tente de novo!',
    'A jornada é muito longa, mas seu número da sorte te espera! Continue tentando!',
    'A persistência leva ao sucesso, mas talvez não nesse ritmo! Tente de novo!'];
let tentativas = 1;
let numeroLimite = 10;
let numeroSecreto = gerarNumeroAleatorio();
let dePrimeira = 'Āi-ya!! Você descobriu seu número da sorte de primeira!';
let mensagemDePrimeiraRandomica = parseInt(Math.random() * numeroLimite );
let mensagemNaoDePrimeiraRandomica = parseInt(Math.random() * numeroLimite);
let mensagemChuteMuitoLongeRandomica = parseInt(Math.random() * numeroLimite);
let mensagemChuteLongeRandomica = parseInt(Math.random() * numeroLimite);
let mensagemChutePertoRandomica = parseInt(Math.random() * numeroLimite);
let mensagemChuteMuitoPertoRandomica = parseInt(Math.random() * numeroLimite);

function exibirTextoNaTela(tag, texto) {
    let campo = document.querySelector(tag);
    campo.innerHTML = texto;
    responsiveVoice.speak(texto, 'Brazilian Portuguese Female', 
    {rate: 1.2});
}

function exibirMensagemInicial() {
    exibirTextoNaTela('h1', 'Nǐ hǎo! Eu sou a Gata da Sorte!');
    exibirTextoNaTela('p', 'Descubra seu número da sorte entre 1 e 10!');
}

document.getElementById('verificar').removeAttribute('disabled');
exibirMensagemInicial()

function verificarChute() {
    let chute = document.querySelector('input').value;
    let mensagemDePrimeiraRandomica = parseInt(Math.random() * numeroLimite);
    let mensagemNaoDePrimeiraRandomica = parseInt(Math.random() * numeroLimite);
    let mensagemChuteMuitoLongeRandomica = parseInt(Math.random() * numeroLimite);
    let mensagemChuteLongeRandomica = parseInt(Math.random() * numeroLimite);
    let mensagemChutePertoRandomica = parseInt(Math.random() * numeroLimite);
    let mensagemChuteMuitoPertoRandomica = parseInt(Math.random() * numeroLimite);

    if (chute == numeroSecreto) {
        if (tentativas > 1) {
            if (tentativas == 2) {
            console.log(mensagemNaoDePrimeiraRandomica);
            exibirTextoNaTela('h1', `${mensagemChinesaNaoDePrimeira[mensagemNaoDePrimeiraRandomica]}`); 
            let mensagemTentativas = 'Você descobriu seu número da sorte com duas tentativas!';
            exibirTextoNaTela('p', mensagemTentativas);
            } else if (tentativas > 2) {
            console.log(mensagemNaoDePrimeiraRandomica);
            exibirTextoNaTela('h1', `${mensagemChinesaNaoDePrimeira[mensagemNaoDePrimeiraRandomica]}`); 
            let mensagemTentativas = `Você descobriu seu número da sorte com ${tentativas} tentativas!`;
            exibirTextoNaTela('p', mensagemTentativas);
            }
        } else {
            console.log(mensagemDePrimeiraRandomica);
            exibirTextoNaTela('p', dePrimeira);
            exibirTextoNaTela('h1', `${mensagemChinesaDePrimeira[mensagemDePrimeiraRandomica]}`);
            }
            document.getElementById('verificar').setAttribute('disabled', true);
            document.getElementById('reiniciar').removeAttribute('disabled');
    } else {
        if (chute == numeroSecreto - 1 || chute == numeroSecreto + 1) {
            exibirTextoNaTela('p', mensagemChuteMuitoPerto[mensagemChuteMuitoPertoRandomica]);
            console.log(mensagemChuteMuitoPertoRandomica);
            } else if (chute <= numeroSecreto - 7 || chute >= numeroSecreto + 7) {
            exibirTextoNaTela('p', mensagemChuteMuitoLonge[mensagemChuteMuitoLongeRandomica]);
            console.log(mensagemChuteLongeRandomica);
            } else if (chute <= numeroSecreto - 4 || chute >= numeroSecreto + 4) {
            exibirTextoNaTela('p', mensagemChuteLonge[mensagemChuteLongeRandomica]);
            console.log(mensagemChuteLongeRandomica);
            } else if (chute <= numeroSecreto - 2 || chute >= numeroSecreto + 2) {
            exibirTextoNaTela('p', mensagemChutePerto[mensagemChutePertoRandomica]);
            console.log(mensagemChutePertoRandomica);
        }
    }
    tentativas++;
    limparCampo();
}

function gerarNumeroAleatorio() {
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length;

    if (quantidadeDeElementosNaLista == numeroLimite) {
        listaDeNumerosSorteados = [];
    }

    if (listaDeNumerosSorteados.includes(numeroEscolhido)) {
        return gerarNumeroAleatorio();
    } else {
        listaDeNumerosSorteados.push(numeroEscolhido);
        console.log(listaDeNumerosSorteados);
        return numeroEscolhido;
    }
}

function limparCampo() {
    chute = document.querySelector('input');
    chute.value = '';
}

function reiniciarJogo() {
    document.getElementById('verificar').removeAttribute('disabled');
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();
    tentativas = 1;
    exibirMensagemInicial();
    document.getElementById('reiniciar').setAttribute('disabled', true);
}