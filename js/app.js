let amigos = [];

function adicionar(){
    let amigo = document.getElementById('nome-amigo');
    let lista = document.getElementById('lista-amigos');
    
    if (amigo.value == '') {
        alert('Digite um nome válido!');
        return;
    }
    
    let nomeFormatado = amigo.value.trim();
    nomeFormatado = nomeFormatado.charAt(0).toUpperCase() + nomeFormatado.slice(1).toLowerCase();

    if (amigos.includes(nomeFormatado)) {
        alert('Nome já adicionado!');
        return;
    }

    amigos.push(nomeFormatado);

    if (lista.textContent == '') {
        lista.textContent = nomeFormatado;
    } else {
        lista.textContent = lista.textContent + ', ' + nomeFormatado;
    }

    amigo.value = '';

    atualizarLista();
    atualizarSorteio();
}


function sortear() {
    if (amigos.length < 4) {
        alert("Adicione pelo menos 4 amigos!");
        return;
    }
    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');

    for (let i = 0; i < amigos.length; i++) {
        
        if (i == amigos.length - 1) {
            sorteio.innerHTML = sorteio.innerHTML + amigos [i] + ' --> ' + amigos [0] + '<br>'; 
        } else {
        sorteio.innerHTML = sorteio.innerHTML + amigos [i] + ' --> ' + amigos [i + 1] + '<br>'; 
        }     
    }

}

function excluirAmigo(index) {
    amigos.splice(index, 1);
    atualizarLista();
    atualizarSorteio();
}

function embaralha(lista) {

    for (let indice = lista.length; indice; indice--) {

        const indiceAleatorio = Math.floor(Math.random() * indice);

        // atribuição via destructuring
        [lista[indice - 1], lista[indiceAleatorio]] = 
            [lista[indiceAleatorio], lista[indice - 1]];
    }
}

function atualizarSorteio() {
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
}

function atualizarLista() {
    let lista = document.getElementById('lista-amigos');
    lista.innerHTML = '';


    for (let i = 0; i < amigos.length; i++) {
        let paragrafo = document.createElement('p');
        paragrafo.textContent = amigos[i];

        paragrafo.addEventListener('click', function() {
            excluirAmigo(i);
    });

        lista.appendChild(paragrafo);
    }
} 

function reiniciar() {
    amigos = [];
    document.getElementById('lista-amigos').innerHTML = '';
    document.getElementById('lista-sorteio').innerHTML = '';
}

let campoAmigo = document.getElementById('nome-amigo');
campoAmigo.addEventListener("keypress", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    adicionar();
  }
});

