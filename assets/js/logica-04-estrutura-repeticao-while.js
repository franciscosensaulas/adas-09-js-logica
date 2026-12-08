function exemploRepetir() {
    let indice = 0;

    // while é uma repetição
    while (indice < 3) {
        alert("Olá mundo");

        // Incrementar
        // Incrementando a variável indice em 1, ou seja, ele recebe ele mesmo + 1
        // indice = 0 + 1 => 1
        // indice = 1 + 1 => 2
        // indice = 2 + 1 => 3
        indice = indice + 1;
        // alert("Quero mais ága");
    }
}

function solicitarNome4Produtos() {
    let indice = 0;

    while (indice < 4) {
        let produto = prompt("Digite o nome do produto");

        indice = indice + 1;
    }
}

function exemploCalculadora() {

    let menuEscolhido = parseInt(prompt("Escolha o menu:\n    0 - Somar\n    1 - Subtrair\n    2 - Multiplicar\n    3 - Dividir\n    4 - Sair"));
    while (menuEscolhido !== 4) {
        let numero1 = parseInt(prompt("Digite o primeiro número"));
        let numero2 = parseInt(prompt("Digite o segundo número"));

        if (menuEscolhido === 0) {
            let soma = numero1 + numero2;
            alert("Soma: " + soma);
        } else if (menuEscolhido === 1) {
            let subtracao = numero1 - numero2;
            alert("Subtração: " + subtracao);
        } else if (menuEscolhido === 2) {
            let multiplicar = numero1 * numero2;
            alert("Multiplicação: " + multiplicar);
        } else if (menuEscolhido === 3) {
            let divisao = numero1 / numero2;
            alert("Divisão: " + divisao);
        }

        menuEscolhido = parseInt(prompt("Escolha o menu:\n    0 - Somar\n    1 - Subtrair\n    2 - Multiplicar\n    3 - Dividir\n    4 - Sair"));
    }
}

function desejarFelizAnoNovo() {
    // let indice = 10;
    // while(indice < 11 && indice > 0){
    // while(indice > 0 && indice < 11){
    //     alert(indice);
    //     indice = indice - 1;

    //     if (indice === 0){
    //         alert("Feliz Ano Novo");
    //     }
    // }

    let indice = 10;
    while (indice > 0) {
        alert(indice);
        indice = indice - 1;
    }
    alert("Feliz Ano Novo");
}

function numerosPares() {
    let indice = 0;

    while (indice <= 10) {
        alert(indice);
        indice = indice + 2;
    }
}

function solicitarNumeros() {
    let quantidadeNumeros = parseInt(prompt("Digite a quantidade de números desejadas"))

    let indice = 0;
    while (indice < quantidadeNumeros) {
        let numero = parseInt(prompt("Digite o número"));

        indice = indice + 1;
    }
}

function solicitarDadosPaciente() {
    let indice = 0;
    while (indice < 2) {
        let nome = prompt("Digite o nome do paciente").trim();
        let altura = parseFloat(prompt("Digite a altura").replace(",", "."));
        let peso = parseFloat(prompt("Digite o peso").replace(",", "."));

        let imc = peso / (altura * altura);

        alert("IMC: " + imc);

        indice = indice + 1;
    }
}

function solicitarNumeroColetandoMetricas() {
    let indice = 0;

    let quantidadePositivo = 0;
    let quantidadeAcima50 = 0;
    let quantidadePares = 0;
    while (indice < 3) {
        let numero = parseInt(prompt("Digite o número"));

        if (numero > 0) {
            // incrementar
            quantidadePositivo = quantidadePositivo + 1;
        }

        if (numero > 50) {
            quantidadeAcima50 = quantidadeAcima50 + 1;
        }

        if (numero % 2 === 0) {
            quantidadePares = quantidadePares + 1;
        }

        indice = indice + 1;
    }
    alert("Quantidade de números positivos: " + quantidadePositivo +
        "\nQuantidade de números acima de 50: " + quantidadeAcima50 +
        "\nQuantidade de números pares: " + quantidadePares);
}

function repetirDiferenteString(){
    // qtd vogais
    // qtd consoantes
    // para quando digitar sair
    let letra = "";

    let quantidadeVogais = 0, quantidadeConsoantes = 0;

    while(letra !== "sair"){
        letra = prompt("Digite a letra ou 'sair'").trim().toLowerCase();

        if (letra === "a" || letra === "e" || letra === "i" || letra === "o" || letra === "u"){
            quantidadeVogais = quantidadeVogais + 1;  
        }else if(letra !== "sair"){
            quantidadeConsoantes = quantidadeConsoantes + 1;
        }
    }
    alert(
        "Quantidade de vogais: " + quantidadeVogais +
        "\nQuantidade de consoantes: " + quantidadeConsoantes
    );
}