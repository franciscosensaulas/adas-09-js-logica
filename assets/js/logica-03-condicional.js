function exemplo01() {
    let limpouCasa = prompt("Limpou a casa? [sim/não]");

    // se limpou casa sim, vou sair
    if (limpouCasa === "sim") {
        alert("Eu posso sair com meus amigos");
    } else { // senão
        alert("Ficarei em casa, bravo(a)");
    }
}

function exemplo02() {
    let temperatura = parseInt(prompt("Digite a temperatura"));

    // se a temperatura for maior que 28
    if (temperatura > 28) {
        alert("Está Quente");
        // senão se temperatura for menor que 6
    } else if (temperatura < 6) {
        alert("Está Frio");
        // senão
    } else {
        alert("Está ameno");
    }
}

function exemploTickets() {
    // Compra de ingresso em lote de acordo com a idade
    // Idade até 10 anos o ingresso 15,00 cada
    // Idade até 15 anos o ingresso 20,00 cada
    // Idade até 17 anos o ingresso 22,00 cada
    // Idade idoso o ingresso 15,00 cada
    // Ingresso preço cheio 30
    let idade = parseInt(prompt("Digite a idade"));
    let quantidadeIngressos = parseInt(prompt("Digite a quantidade de ingressos"));

    let precoCadaIngresso = 0;

    if (idade <= 10) {
        precoCadaIngresso = 15;
    } else if (idade <= 15) {
        precoCadaIngresso = 20;
    } else if (idade <= 17) {
        precoCadaIngresso = 22;
    } else if (idade >= 65) {
        precoCadaIngresso = 15;
    } else {
        precoCadaIngresso = 30;
    }

    let total = quantidadeIngressos * precoCadaIngresso;

    alert(
        "RESUMO DA COMPRA DE INGRESSOS\n\n" +
        "Idade: " + idade + " anos\n" +
        "Quantidade de ingressos: " + quantidadeIngressos + "\n" +
        "Preço de cada ingresso: R$ " + precoCadaIngresso.toFixed(2) + "\n\n" +
        "TOTAL DA COMPRA: R$ " + total.toFixed(2)
    );
}

function exemploOperadorLogicoE() {
    let limpouCasa = false;
    let fezComida = false;
    console.log("limpouCasa: " + limpouCasa);
    console.log("fezComida: " + fezComida);

    if ((limpouCasa === true) && (fezComida === true)) {
        console.log("Vou para baladinha");
    } else {
        console.log("Vou abrir o msn");
    }

    // TABELA VERDADE E
    // V e V => V
    // F e V => F
    // V e F => F
    // F e F => F
}

function exemploOperadorLogicoOu() {
    // ASSUMIR QUE JÁ TEMOS O LEITE
    let temToddy = false;
    let temNescau = false;

    // Operador Lógico OU => ||
    if ((temToddy === true) || (temNescau === true)) {
        console.log("Podemos fazer o nescau");
    } else {
        console.log("Vou tomar leite com mel");
    }

    // Tabela Verdade Ou
    // V ou V => V
    // V ou F => V
    // F ou V => V
    // F ou F => F
}

function exemploCaixa() {
    // Aplicar desconto em uma compra de acordo com valor da compra
    // min: 100 max: 250 => R$ 20
    // min: 251 max: 400 => R$ 30
    // min: 401 max: 700 => R$ 40
    // min: 701 => R$ 50
    let valorCompra = parseInt(prompt("Digite o valor da compra"));
    // let valorCompra = 500;

    let desconto = 0;

    if ((valorCompra >= 100) && (valorCompra < 251)) {
        desconto = 20; // Atualizando a variável desconto com R$ 20
    } else if ((valorCompra >= 251) && (valorCompra < 401)) {
        desconto = 30;
    } else if ((valorCompra >= 401) && (valorCompra < 701)) {
        desconto = 40;
    } else if (valorCompra >= 701) {
        desconto = 50;
    }

    let valorTotal = valorCompra - desconto;
    console.log("Valor da Compra: R$ " + valorCompra);
    console.log("Desconto: R$ " + desconto);
    console.log("Valor Total: R$ " + valorTotal);

    // min: 401 max: 700 => R$ 40
    // min: 701 => R$ 50
}

function exemploTicket() {
    // let idade = parseInt(prompt("Digite a sua idade"));
    let idade = 32;

    let percentualDesconto = 0;

    if ((idade < 18) || (idade >= 60)) {
        percentualDesconto = 0.50;
    }

    let valorIngresso = 50.00;
    let valorDesconto = valorIngresso * percentualDesconto;

    let totalIngresso = valorIngresso - valorDesconto;
    console.log("Idade: " + idade + " anos");
    console.log("Percentual de desconto: " + (percentualDesconto * 100) + "%");
    console.log("Valor do ingresso: R$ " + valorIngresso.toFixed(2));
    console.log("Valor do desconto: R$ " + valorDesconto.toFixed(2));
    console.log("Total a pagar: R$ " + totalIngresso.toFixed(2));
}

function exemploLogin() {
    let login = prompt("Digite o seu usuário");
    let senha = prompt("Digite a senha");

    if (((login === "admin") || (login === "francisco")) && (senha === "vaca amarela")) {
        alert("Login realizado com sucesso");
        window.location.href = "index.html";
    } else {
        alert("Login e/ou senha inválidos");
    }
}

function inteiroAleatorio(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function exemploRestaurante() {
    // Restaurante horário de atendimento das 18 até 23
    let hora = prompt("Digite a hora atual ex.: 19");

    if ((hora < 18) || (hora > 23)) {
        alert("Não recebemos pedidos, pois o restaurante está fechado");
    } else {
        let prato = prompt("Digite o prato desejado");
        let codigoPedido = inteiroAleatorio(1, 9999);
        alert("Pedido realizado com sucesso com o código: " + codigoPedido);

        let receberAtualizacaoPedido = confirm("Deseja receber atualização do pedido no zap?");

        if (receberAtualizacaoPedido === true) {
            let numeroTelefone = prompt("Digite o número do seu zap");
            alert("Enviaremos infos sobre o seu pedido " + codigoPedido 
                + " do prato " + prato
                + " para o número: " + numeroTelefone
            );
        }
    }
}
