function maiusculas() {
    let mensagem = "Abacate com pera e limão";

    let novaMensagem = mensagem.toUpperCase();

    alert("Mensagem original: " + mensagem + "\nNova mensagem: " + novaMensagem);
}

function minusculas() {
    let mensagem = "Abacate com pera e LimÃO";

    let novaMensagem = mensagem.toLowerCase();

    alert("Mensagem original: " + mensagem + "\nNova mensagem: " + novaMensagem);
}

function contarCaracteres() {
    let aluna = "  Judity da Silva Com Souza ";
    let quantidadeCaracteres = aluna.length;

    alert("Nome da aluna: '" + aluna + "'\nQuantidade de caracteres: " +
        quantidadeCaracteres);
}

function removerEspacosComeco() {
    let aluna = "  Judity da Silva Com Souza ".trimStart();
    let quantidadeCaracteres = aluna.length;

    alert("Nome da aluna: '" + aluna + "'\nQuantidade de caracteres: " +
        quantidadeCaracteres);
}

function removerEspacosFim() {
    let aluna = "  Judity da Silva Com Souza ".trimEnd();
    let quantidadeCaracteres = aluna.length;

    alert("Nome da aluna: '" + aluna + "'\nQuantidade de caracteres: " +
        quantidadeCaracteres);
}

function removerEspacosComecoFim() {
    // let aluna = "  Judity da Silva Com Souza ".trimStart().trimEnd();
    let aluna = "  Judity da Silva Com Souza ".trim();
    let quantidadeCaracteres = aluna.length;

    alert("Nome da aluna: '" + aluna + "'\nQuantidade de caracteres: " +
        quantidadeCaracteres);
}

function verificarTerminaCom() {
    let produto = prompt("Digite o nome do prato");
    // let produto = "Macarrão com calabresa";
    if (produto.toLowerCase().trim().endsWith("calabresa") === true) {
        alert("Jantar do professor querido do meu core");
    } else {
        alert("Professor fica sem jantar");
    }
}

function verificarComecaCom() {
    let produto = prompt("Digite o nome da bebida");

    if (produto.toUpperCase().trim().startsWith("TODDY") == true) {
        alert("Pode tomar");
    } else if (produto.toUpperCase().trim().startsWith("NESCAU") == true) {
        alert("Melhor n tomar, compre toddy no mercado");
    } else {
        alert("Pode tomar");
    }
}

function verificarSeContem() {
    let produto = prompt("Digite o nome da bebida");

    if (produto.includes("limão") === true || produto.includes("limonada") === true) {
        alert("Alguma coisa com limão")
    } else {
        alert("Não tem limão");
    }
}

function obterParteString() {
    let hoje = "Blumenau, 10 de dezembro de 2026";

    let partes = hoje.split(",").split();

    let cidade = partes[0];

    let data = partes[1].trim();

    let partesData = data.split(" ");
    console.log(cidade);
    console.log("'" + data + "'");
    console.log(partesData);
}

function validarData() {
    let data = prompt("Digite a data no formato (31/01/2027):");
    let regex = /^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/;

    if (regex.test(data) === true) {
        alert("Data válida");
    } else {
        alert("Data inválida");
    }
}

function validarDataEnquantoNãoInvalida() {
    let data = prompt("Digite a data no formato (31/01/2027):").trim();
    let regex = /^[0-9]{2}\/[0-9]{2}\/[0-9]{4}$/;

    let dataValida = false;

    while(dataValida === false){   
        if (regex.test(data) === true) {
            dataValida = true;
        } else {
            data = prompt("Digite a data no formato (31/01/2027):").trim();
        }
    }
}

function substituirTodos(){
    let hoje = "Blumenau, 10 de dezembro de 2026";
    // Substituir a ',' por nada
    hoje = hoje.replaceAll(",", "");
    // Substituir 'de' por nada
    hoje = hoje.replaceAll("de ", "");
    let partes = hoje.split(" ");
    console.log(partes);
}

function pegarParteString(){
    let data = "20/04/2025";
    let dia = data.slice(0, 2);
    let mes = data.slice(3, 5);
    let ano = data.slice(6, 10);

    console.log(dia);
    console.log(mes);
    console.log(ano);
}