// ==========================================
// 1. CAPTURANDO OS ELEMENTOS DO HTML
// ==========================================

const Name = document.querySelector("#nome")
const Peso = document.querySelector("#peso")
const Altura = document.querySelector("#altura")
const Calcular = document.querySelector("#btn-calcular")
const ValorImc = document.querySelector("#valor-imc")
const Classificacao = document.querySelector("#classificacao")
const Saudacao = document.querySelector("#saudacao")
const PesoInformado = document.querySelector("#peso-informado")
const AlturaInformada = document.querySelector("#altura-informada")
const Indicador = document.querySelector("#indicador")
const Limpar = document.querySelector("#btn-limpar")
const MensagemErro = document.querySelector("#mensagem-erro")
const Personagem = document.querySelector("#personagem")
const MensagemResultado = document.querySelector("#mensagem-resultado")


// ==========================================
// 2. FUNÇÃO PARA CALCULAR O IMC
// ==========================================

function CalcularIMC() {

    // Verifica se o nome contém números
    if (/\d/.test(Name.value)) {
        MensagemErro.innerText = "O nome não pode conter números."
        MensagemErro.style.color = "green"
        MensagemErro.style.fontSize = "20px"
        return
    }

    // Verifica se o campo de nome está vazio
    if (Name.value.trim() === "") {
        MensagemErro.innerText = "Por favor, preencha seu nome."
        MensagemErro.style.color = "green"
        MensagemErro.style.fontSize = "20px"
        return
    }

    // Verifica se o campo de peso está vazio
    if (Peso.value === "") {
        MensagemErro.innerText = "Por favor, preencha seu peso."
        MensagemErro.style.color = "green"
        MensagemErro.style.fontSize = "20px"
        return
    }

    // Verifica se o campo de altura está vazio
    if (Altura.value === "") {
        MensagemErro.innerText = "Por favor, preencha sua altura."
        MensagemErro.style.color = "green"
        MensagemErro.style.fontSize = "20px"
        return
    }


    // ==========================================
    // 3. CONVERSÃO E VALIDAÇÃO DOS NÚMEROS
    // ==========================================

    // Converte os valores dos inputs em números
    const PesoNumero = Number(Peso.value)
    const AlturaNumero = Number(Altura.value)

    // Impede valores negativos ou iguais a zero
    // O operador || significa OU
    if (PesoNumero <= 0 || AlturaNumero <= 0) {
        MensagemErro.innerText = "Digite um peso e uma altura maiores que 0."
        MensagemErro.style.color = "green"
        MensagemErro.style.fontSize = "20px"
        return
    }

    // Verifica os limites permitidos para a altura
    if (AlturaNumero < 0.50 || AlturaNumero > 2.80) {
        MensagemErro.innerText = "Informe uma altura entre 0,50 m e 2,80 m."
        MensagemErro.style.color = "green"
        MensagemErro.style.fontSize = "20px"
        return
    }

    // Verifica os limites permitidos para o peso
    if (PesoNumero < 20 || PesoNumero > 500) {
        MensagemErro.innerText = "Informe um peso entre 20 kg e 500 kg."
        MensagemErro.style.color = "green"
        MensagemErro.style.fontSize = "20px"
        return
    }

    // Remove a mensagem de erro após todas as validações
    MensagemErro.innerText = ""


    // ==========================================
    // 4. CÁLCULO DO IMC
    // ==========================================

    // Fórmula: peso dividido pela altura ao quadrado
    const IMC = PesoNumero / (AlturaNumero * AlturaNumero)

    // Exibe o resultado com duas casas decimais
    ValorImc.innerText = IMC.toFixed(2)


    // ==========================================
    // 5. CLASSIFICAÇÃO DO IMC
    // ==========================================

    // Abaixo do peso
    if (IMC < 18.5) {
        Classificacao.innerText = "Abaixo do peso"
        Indicador.style.left = "8%"
        Personagem.src = "./assets/abaixo-do-peso.svg"
    }

    // Peso adequado
    else if (IMC >= 18.5 && IMC < 25) {
        Classificacao.innerText = "Peso adequado"
        Indicador.style.left = "25%"
        Personagem.src = "./assets/peso-adequado.svg"
    }

    // Sobrepeso
    else if (IMC >= 25 && IMC < 30) {
        Classificacao.innerText = "Sobrepeso"
        Indicador.style.left = "42%"
        Personagem.src = "./assets/sobrepeso.svg"
    }

    // Obesidade grau I
    else if (IMC >= 30 && IMC < 35) {
        Classificacao.innerText = "Obesidade grau I"
        Indicador.style.left = "58%"
        Personagem.src = "./assets/obesidade-1.svg"
    }

    // Obesidade grau II
    else if (IMC >= 35 && IMC < 40) {
        Classificacao.innerText = "Obesidade grau II"
        Indicador.style.left = "75%"
        Personagem.src = "./assets/obesidade-2.svg"
    }

    // Obesidade grau III
    else if (IMC >= 40) {
        Classificacao.innerText = "Obesidade grau III"
        Indicador.style.left = "92%"
        Personagem.src = "./assets/obesidade-3.svg"
    }


    // ==========================================
    // 6. ATUALIZAÇÃO DA INTERFACE
    // ==========================================

    // Exibe uma saudação personalizada
    Saudacao.innerText = `Olá, ${Name.value.trim()}`

    // Exibe o peso informado
    PesoInformado.innerText = `${Peso.value} kg`

    // Exibe a altura informada
    AlturaInformada.innerText = `${Altura.value} m`

    // Torna o indicador da classificação visível
    Indicador.style.visibility = "visible"

    // Remove a mensagem inicial após o cálculo
    MensagemResultado.innerText = ""

}


// ==========================================
// 7. FUNÇÃO PARA LIMPAR OS DADOS
// ==========================================

function LimparDdos() {

    // Limpa os campos do formulário
    Name.value = ""
    Altura.value = ""
    Peso.value = ""

    // Limpa os resultados apresentados
    ValorImc.innerText = "--"
    PesoInformado.innerText = "--"
    AlturaInformada.innerText = "--"

    // Esconde o indicador
    Indicador.style.visibility = "hidden"

    // Restaura os textos iniciais
    Saudacao.innerText = "Seu resultado"
    MensagemResultado.innerText = "Preencha suas informações para começar."
    Classificacao.innerText = "Aguardando cálculo"

    // Restaura a imagem original do personagem
    Personagem.src = "./assets/personagem.svg"

    // Remove possíveis mensagens de erro
    MensagemErro.innerText = ""

}


// ==========================================
// 8. EVENTOS DOS BOTÕES
// ==========================================

// Executa a função de cálculo ao clicar no botão
Calcular.addEventListener("click", CalcularIMC)

// Executa a função de limpar ao clicar no botão
Limpar.addEventListener("click", LimparDdos)