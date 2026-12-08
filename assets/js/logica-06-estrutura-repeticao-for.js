function exemploOlaMundo() {
    // declaração da variável
    let indice = 0;
    // condição da repetição
    while (indice < 5) {
        alert("Olá mundo");
        // incrementar
        indice = indice + 1;
    }

    // for (declaração da variável; condição da repetição; incrementar) {
    for (let indice = 0; indice < 5; indice = indice + 1) {
        alert("Olá mundo");
    }
}

function solicitarCores() {
    for (let indice = 0; indice < 4; indice = indice + 1) {
        let cor = prompt("Digite o nome da cor");
    }
}

function solicitarDadosAlunos() {
    for (let indice = 0; indice < 3; indice = indice + 1) {
        let nomeAluno = prompt("Digite o nome do aluno").trim();
        let nota1 = parseFloat(prompt("Digite a nota 1"));
        let nota2 = parseFloat(prompt("Digite a nota 2"));

        let media = (nota1 + nota2) / 2;
        alert(nomeAluno + " tem a média " + media);
    }
}

function calcularBonusSalario() {
    /*
        Cargo (bonificação)
            Junior          5%
            Pleno           10%
            Senior          20%
            Especialista    30%

        Solicitar para 3 colaboradores nome, cargo, numero PIS, quantidade horas mensais, valor por hora, tem unimed
        Calcular o valor da bonificação de acordo com cargo (necessita calcular salário bruto)
        Apresentar no final a quantidade de junior, pleno, senior, especialista
        Apresentar a quantidade de pessoas que tem unimed e qtd que n tem
        Apresentar a quantidade de pessoas que trabalham mais que 160 horas mensais
    */
    let quantidadeTrabalhaMais160 = 0;
    let quantidadeTemUnimed = 0, quantidadeNaoTemUnimed = 0;

    for (let indice = 0; indice < 1; indice = indice + 1) {
        let nome = prompt("Digite o nome do colaborador").trim();
        let cargo = prompt("Digite o cargo [Junior/Pleno/Senior/Especialista]").toLowerCase().trim();
        let cpf = prompt("Digite o cpf").trim();
        let quantidadeHoras = parseInt(prompt("Digite a quantidade de horas").trim());
        let valorHora = parseFloat(prompt("Digite o valor hora").replaceAll("R$", "").replaceAll(",", ".").trim());
        let temUnimed = prompt("Tem unimed? [sim/não]").trim().toLowerCase();

        let salarioBruto = valorHora * quantidadeHoras;
        let percentualBonificao = 0;

        if(cargo === "junior"){
            percentualBonificao = 0.05;
        } else if(cargo === "pleno"){
            percentualBonificao = 0.10;
        } else if(cargo === "senior"){
            percentualBonificao = 0.20;
        } else if(cargo === "especialista"){
            percentualBonificao = 0.30;
        }

        let bonificao = salarioBruto * percentualBonificao;

        if (quantidadeHoras > 160) {
            quantidadeTrabalhaMais160 = quantidadeTrabalhaMais160 + 1;
        }

        if (temUnimed === "sim") {
            quantidadeTemUnimed = quantidadeTemUnimed + 1;
        } else {
            quantidadeNaoTemUnimed = quantidadeNaoTemUnimed + 1;
        }

        alert("Percentual da bonificação: " + percentualBonificao.toFixed(2) + 
            "\nBonificação: " + bonificao.toFixed(2)
        )
    }
    alert("Quantidade de pessoas que trabalham mais que 160 horas: " + quantidadeTrabalhaMais160 + 
        "\nQuantidade tem unimed: " + quantidadeTemUnimed + 
        "\nQuantidade não tem unimed: " + quantidadeNaoTemUnimed
    )
}