function solicitarDadosBrinquedo() {
    let brinquedo = prompt("Digite o nome do brinquedo");
    let descricao = prompt("Digite a descrição");

    alert(brinquedo + ":" + descricao);
}

// Criar uma função solicitarDadosTickes
// Solicitar o nome da atração do ticket 1
// Solicitar o nome do personagem principal da atração 1
// Solicitar o nome do diretor da atração 1
// Solicitar o nome da atração do ticket 2
// Solicitar o nome do personagem principal da atração 2
// Solicitar o nome do diretor da atração 2
// Apresentar todos os dados


function solicitarDadosApartamento() {
    let endereco = prompt("Digite o endereço do apartamento");
    let metrosQuadrados = parseInt(prompt("Digite a quantidade de metros²"))

    alert("Apartamento:\n" + endereco + "\nMetros² " + metrosQuadrados);
}

function solicitarNumerosSomar() {
    let numero1 = parseInt(prompt("Digite um número"));
    let numero2 = parseInt(prompt("Digite outro número"));

    let soma = numero1 + numero2;

    alert(
        "Número 1: " + numero1 +
        "Número 2: " + numero2 +
        "Soma: " + soma
    );
}

function exemploMercadinho() {
    // Solicitar dados 2 produtos (nome, quantidade, preço)
    // Apresentar o total de cada produto
    // Total da compra

    let produto1 = prompt("Digite o nome do produto 1");
    let quantidadeProduto1 = parseInt(prompt("Digite a quantidade do produto 1"));
    let precoProduto1 = parseFloat(prompt("Digite o preço do produto 1"));

    let produto2 = prompt("Digite o nome do produto 2");
    let quantidadeProduto2 = parseInt(prompt("Digite a quantidade do produto 2"));
    let precoProduto2 = parseFloat(prompt("Digite o preço do produto 2"));

    let totalProduto1 = quantidadeProduto1 * precoProduto1;
    let totalProduto2 = quantidadeProduto2 * precoProduto2;

    let totalPedido = totalProduto1 + totalProduto2;

    alert(
        "RESUMO DA COMPRA\n\n" +
        "Produto 1: " + produto1 + "\n" +
        "Quantidade: " + quantidadeProduto1 + "\n" +
        "Preço unitário: R$ " + precoProduto1.toFixed(2) + "\n" +
        "Total: R$ " + totalProduto1.toFixed(2) + "\n\n" +

        "Produto 2: " + produto2 + "\n" +
        "Quantidade: " + quantidadeProduto2 + "\n" +
        "Preço unitário: R$ " + precoProduto2.toFixed(2) + "\n" +
        "Total: R$ " + totalProduto2.toFixed(2) + "\n\n" +

        "TOTAL DA COMPRA: R$ " + totalPedido.toFixed(2)
    );
}