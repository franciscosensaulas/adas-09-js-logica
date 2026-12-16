function exemplo01() {
    let enderecos = [], condominios = [];

    // for (let indice = 0; indice < 4; indice = indice + 1) {
    for (let i = 0; i < 4; i += 1) {
        condominios.push(prompt("Digite o nome do condominio"));
        enderecos.push(prompt("Digite o endereço"));
    }

    // Apresentar os dados
    for (let i = 0; i < condominios.length; i += 1) {
        alert("Condomínio: " + condominios[i] + " endereço " + enderecos[i]);
    }
}

function inteiroAleatorio(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

function megaDaVirada() {
    // Solicitar 6 números para o usuário e apresentar
    // Gerar 6 números aleatórios
    // Informar se ele ganhou ou n
    let numerosSorte = [], numerosSorteados = [];

    alert("bem-vindo a mega da virada");
    for (let i = 0; i < 6; i += 1) {
        let numero = parseInt(prompt("Digite o número"));

        while (numero < 1 || numero > 100) {
            numero = parseInt(prompt("Número inválido, deve ser entre 1 e 100.\nDigite o número"));
        }
        numerosSorte.push(numero);
    }

    // alert("Sorteando números....");
    for (let i = 0; i < numerosSorte.length; i += 1) {
        let numeroAleatorio = inteiroAleatorio(1, 100);
        numerosSorteados.push(numeroAleatorio);
    }
    // alert("Números sorteados.");
    // alert("Tanana");
    // alert("Tanana");
    // alert("Tanana");

    let texto = "Números escolhidos: ";
    for (let i = 0; i < numerosSorte.length; i += 1) {
        texto = texto + numerosSorte[i] + ", ";
    }

    texto = texto + "\nNúmeros sorteados: ";
    for (let i = 0; i < numerosSorteados.length; i += 1) {
        texto = texto + numerosSorteados[i] + ", ";
    }

    alert(texto);
}

/*
Ex.1: Solicitar nome do serviço do salão de beleza, data do agendamento, nome da cliente
Vamos fazer isso para 3 clientes
Armazenar todos os dados em vetores, utilizar for
Vamos primeiro solicitar os dados para o usuário
Para data vamos solicitar e devemos utilizar Date(procurar na internet)
Apresentar nome das clientes depois de solicitar (utilizar for), nome de cada cliente por vez
Apresentar as datas dos agendamentos no padrão (20/12/2027) depois de solicitar (utilizar for)
Apresnetar todos as informações em um alert
*/