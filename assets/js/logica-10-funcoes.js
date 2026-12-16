function solicitarNomes() {
    const nome = prompt("Digite o primeiro nome");
    const segundoNome = prompt("Digite o segundo nome");
    const sobrenome = prompt("Digite o sobrenome");

    let nomeCompleto = gerarNomeCompleto(nome, segundoNome, sobrenome);
    alert(`Seu nome completo é ${nomeCompleto}`);
}

// função com retorno que recebe 3 parâmetros (nome, segundoNome, sobrenome)
function gerarNomeCompleto(nome, segundoNome, sobrenome) {
    // let completo1 = nome + " " + segundoNome + " " + sobrenome;
    let completo = `${nome} ${segundoNome} ${sobrenome}`;
    return completo;
}

function exemploLucro() {
    let nomeSocioA = prompt("Nome do sócio A");
    let percentualSocioA = parseFloat(prompt("Percentual da sociedade").replace(",", "."));

    let nomeSocioB = prompt("Nome do sócio B");
    let percentualSocioB = parseFloat(prompt("Percentual da sociedade").replace(",", "."));

    let nomeSocioC = prompt("Nome do sócio C");
    let percentualSocioC = parseFloat(prompt("Percentual da sociedade").replace(",", "."));

    let lucro = parseFloat(prompt("Valor do lucro da empresa").replace(",", "."));

    let lucroSocioA = calcularValorLucroPorSocio(percentualSocioA, lucro);
    let lucroSocioB = calcularValorLucroPorSocio(percentualSocioB, lucro);
    let lucroSocioC = calcularValorLucroPorSocio(percentualSocioC, lucro);
    alert(`
        ===== DISTRIBUIÇÃO DE LUCROS =====

        Sócio: ${nomeSocioA}
        Participação: ${percentualSocioA}%
        Lucro: R$ ${lucroSocioA.toFixed(2)}

        Sócio: ${nomeSocioB}
        Participação: ${percentualSocioB}%
        Lucro: R$ ${lucroSocioB.toFixed(2)}

        Sócio: ${nomeSocioC}
        Participação: ${percentualSocioC}%
        Lucro: R$ ${lucroSocioC.toFixed(2)}

        -------------------------------
        Lucro total da empresa: R$ ${lucro.toFixed(2)}
    `);
}

function calcularValorLucroPorSocio(percentualSociedade, valorLucro) {
    return (percentualSociedade * 100) / valorLucro;
}

function exemploMediaAluno(){
    const nome = "Pedro";
    const nota1 = 10, nota2 = 9.6, nota3 = 8.75;
    const media = calcularMedia(nota1, nota2, nota3);
    const situacao = obterSituacaoMedia(media);
    alert(`Aluno: ${nome}\nMédia: ${media}\nSituação: ${situacao}`);
}

function calcularMedia(nota1, nota2, nota3){
    return (nota1 + nota2 + nota3) / 3;
}

function obterSituacaoMedia(media){
    if (media >= 7){
        return "Aprovado";
    } else if(media >= 5) {
        return "Em Exame";
    }

    return "Reprovado";
}