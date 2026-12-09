// CRUD
// Create:  Permitir cadastrar
// Read:    Permitir visualizar
// Update:  Permitir alterar
// Delete:  Permitir apagar

function armazenarFrutas() {
    // let fruta1 = "Banana";
    // let fruta2 = "Jaca";
    // let fruta3 = "Morano";
    // let fruta4 = "Tomate";

    // Alterar o valor da fruta3
    // fruta3 = "Morango";

    // Criando uma vetor/lista/array
    let frutas = [];
    // push => empurrar
    // C: Adicionando elemento na lista
    frutas.push("Banana");  // Adicionar 'Banana' no indice 0
    frutas.push("Jaca");    // Adicionar 'Jaca' no indice 1
    frutas.push("Morano");  // Adicionar 'Morango' no indice 2
    frutas.push("Alface");  // Adicionar 'Alface' no indice 3
    frutas.push("Tomate");  // Adicionar 'Tomate' no indice 4

    // U: Atualizar o nome da fruta no indice 2, corrigindo o nome da fruta
    frutas[2] = "Morango";

    // D: Remover o elemento do indice 3 (Alface), removendo 1 único elemento
    frutas.splice(3, 1);

    // R: Apresentar os elementos da vetor/lista/array
    alert(
        "Fruta 1: " + frutas[0] + "\n" +
        "Fruta 2: " + frutas[1] + "\n" +
        "Fruta 3: " + frutas[2] + "\n" +
        "Fruta 4: " + frutas[3] + "\n"
    );
}

function exemploVetorComInteracao() {
    let nomes = [];

    alert("Vamos criar um ranking dos melhores animes");

    nomes.push(prompt("Digite o nome do seu primeiro anime"));
    nomes.push(prompt("Digite o nome do seu segundo anime"));
    nomes.push(prompt("Digite o nome do seu terceiro anime"));

    // Vamos alterar o nome dos animes
    nomes[0] = "Bleach";
    nomes[1] = "Jujutsu Kaisen";
    nomes[2] = "Death Note";

    alert("Animes:\n" + nomes[0] + "\n" + nomes[1] + "\n" + nomes[2]);
}

function exemploBaladinha() {
    // bebidas vamos armazenar o valor 
    let valorConsumoBebidas = [], consumidores = [];

    consumidores.push(prompt("Digite o nome do cliente"));
    valorConsumoBebidas.push(parseFloat(prompt("Digite o valor consumido")));

    consumidores.push(prompt("Digite o nome do cliente"));
    valorConsumoBebidas.push(parseFloat(prompt("Digite o valor consumido")));

    consumidores.push(prompt("Digite o nome do cliente"));
    valorConsumoBebidas.push(parseFloat(prompt("Digite o valor consumido")));

    let totalConsumido = valorConsumoBebidas[0] + valorConsumoBebidas[1] + valorConsumoBebidas[2];

    // Para saber a quantidade de elementos que o vetor tem <nomeVetor>.length
    let quantidadePessoasConsumindo = valorConsumoBebidas.length;

    let media = totalConsumido / quantidadePessoasConsumindo;

    // Apresentar todos os dados
    alert(
        "RELATÓRIO DE CONSUMO DE BEBIDAS\n\n" +

        "Cliente: " + consumidores[0] +
        "\nValor consumido: R$ " + valorConsumoBebidas[0].toFixed(2) +

        "\n\nCliente: " + consumidores[1] +
        "\nValor consumido: R$ " + valorConsumoBebidas[1].toFixed(2) +

        "\n\nCliente: " + consumidores[2] +
        "\nValor consumido: R$ " + valorConsumoBebidas[2].toFixed(2) +

        "\n\n------------------------" +
        "\nTotal consumido: R$ " + totalConsumido.toFixed(2) +
        "\nQuantidade de pessoas: " + quantidadePessoasConsumindo +
        "\nMédia de consumo: R$ " + media.toFixed(2)
    );
}