let codigos = [], enderecos = [], condominios = [], valorCondominioMensais = [];
let codigoAtual = 1;

function exemplo02() {
    let menu = `MENU:
1 - Cadastrar
2 - Listar
3 - Listar Detalhado
4 - Estatítica dos condomínos
5 - Sair
Digite o número do menu desejado`;

    let menuDesejado = 0;
    while (menuDesejado !== 5) {
        menuDesejado = parseInt(prompt(menu));

        if (menuDesejado === 1) {
            cadastrarCondominio()
        } else if (menuDesejado === 2) {
            listarCondominios()
        } else if (menuDesejado === 3) {
            listarDetalhado();
        } else if (menuDesejado === 4) {
            apresentarEstatisticas()
        }
    }
}

function cadastrarCondominio() {
    codigos.push(codigoAtual);
    condominios.push(prompt("Digite o nome do condominio"));
    enderecos.push(prompt("Digite o endereço"));
    valorCondominioMensais.push(parseFloat(prompt("Digite o valor do condomínio")));

    codigoAtual = codigoAtual + 1;
}

function listarCondominios() {
    // Apresentar os dados um de cada vez
    // for (let i = 0; i < condominios.length; i += 1) {
    //     alert("Condomínio: " + codigos[i] + "\nNome: " + condominios[i] + "\nEndereço " + enderecos[i]);
    // }

    let texto = "";
    for (let i = 0; i < condominios.length; i += 1) {
        texto = texto + "Condomínio: " + codigos[i] + "\nNome: " + condominios[i] + "\nEndereço " + enderecos[i] + "\n\n";
    }
    alert(texto);
}

function listarDetalhado() {
    let texto = "Condimínios: " + condominios.length + "\n";
    for (let i = 0; i < condominios.length; i += 1) {
        texto = texto + condominios[i] + " " + enderecos[i] + "\n";
    }
    alert(texto);
}

function apresentarEstatisticas() {
    let somaTotalCondominios = 0;
    for (let i = 0; i < condominios.length; i += 1) {
        somaTotalCondominios = somaTotalCondominios + valorCondominioMensais[i];
    }
    let media = somaTotalCondominios / condominios.length;
    alert("Total cobrado dos condomínios: " + somaTotalCondominios + "\nMédia: " + media);
}