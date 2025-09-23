// Cria a lista para receber os amigos indicados para o sorteio
let listaAmigosAdicionados = [];

// Seleciona os elementos HTML
const ulListaAmigos = document.getElementById("listaAmigos");
const ulResultado = document.getElementById("resultado");
const inputAmigo = document.getElementById('amigo');

// Foco no input
inputAmigo.focus();

// Adiciona amigo na lista 
function adicionarAmigo(){
    // Limpa mensagens de sorteio do amigo 
    ulResultado.innerHTML = "";
    
    // Obtem nome do amigo digitado
    let amigoAdicionado = inputAmigo.value.trim(); 
    console.log(amigoAdicionado);

    // Se o input for válido, adiciona amigo na lista e exibe na tela 
    if(amigoAdicionado == ""){
        alert("Por favor, insira um nome"); 
    } else {
        // Compara tudo em minúsculo para verificar se já existe amigo na lista
        let jaExiste = listaAmigosAdicionados.some(
            amigo => amigo.toLowerCase() === amigoAdicionado.toLowerCase()
        );

        if (jaExiste){
            alert(amigoAdicionado + " já está na lista");         
        }
        else {
            // Ajusta para formato: primeira letra maiúscula, demais minúsculas
            amigoAdicionado = amigoAdicionado.charAt(0).toUpperCase() + amigoAdicionado.slice(1).toLowerCase();

            // Adiciona amigo na lista 
            listaAmigosAdicionados.push(amigoAdicionado);

            // Criando elemento na lista de exibiçao na tela 
            let li = document.createElement("li");
            li.textContent = amigoAdicionado;
            ulListaAmigos.appendChild(li);                     
        };
        // Limpa input
        inputAmigo.value = "";    
    };
    inputAmigo.focus();
};

function sortearAmigo(){
    console.log("Entrei no sorteio");
    // Obtem tamanho da lista
    let tamanhoLista = listaAmigosAdicionados.length 
    
    // Se lista for válida, realiza sorteio do amigo secreto 
    if (tamanhoLista == 0){
        alert("Antes de sortear, adicione amigos"); 
    } else {
        if(tamanhoLista == 1){
            alert("Para sortear um amigo é necessário adicionar ao menos dois amigos")
        } else{
            // Sorteia um indice aleatório
            let indiceAleatorio = Math.floor(Math.random() * tamanhoLista);
            
            // Exibe o amigo secreto sorteado
            ulResultado.innerHTML = ("Amigo Secreto: " + listaAmigosAdicionados[indiceAleatorio]);
        };
    };
};

// Reinicia os elementos e a lista dos amigos
function reiniciar(){
    ulListaAmigos.innerHTML = ""
    ulResultado.innerHTML = ""; 
    inputAmigo.value = "";
    listaAmigosAdicionados = [];
    inputAmigo.focus();
}