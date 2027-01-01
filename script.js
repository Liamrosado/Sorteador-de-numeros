//Seleciona os principais eventos e inputs do Formulário
const formulario = document.querySelector("form")
const inputQuantidade = document.getElementById("quantidade")
const inputInicio = document.getElementById("inicio")
const inputMaximo = document.getElementById("fim")
const checkboxNaoRepetir = document.getElementById("unicos")
const mensagemErro = document.getElementById("erro")

// Seleciona as partes mais importantes da estrutura
const resultado = document.getElementById("resultado")
const areaResultado = document.querySelector(`[aria-label="Números sorteados"]`)
const rodada = document.getElementById("rodada")
const voltar = document.getElementById("voltar")

// Mantém o número da rodada entre sorteios
let contador = 0

formulario.onsubmit = (event) => {
    event.preventDefault()
    const quantidade = Number(inputQuantidade.value)
    const minimo = Number(inputInicio.value)
    const maximo = Number(inputMaximo.value)
    const naoRepetir = checkboxNaoRepetir.checked
    const erro = validacaoIntervalo(minimo, maximo, quantidade, naoRepetir)

    if (erro) {
        mensagemErro.textContent = `Aconteceu um Erro: ${erro}`
        return
    }

    const listaCompleta = sortearNumeros(quantidade, minimo, maximo, naoRepetir)
    formulario.hidden = true
    resultado.hidden = false
    contador++
    exibirResultado(listaCompleta, contador)
}

formulario.oninput = () => {
    mensagemErro.textContent = ""
}


voltar.onclick = () => {
    resultado.hidden = true
    formulario.hidden = false
    areaResultado.textContent = ""
}

function validacaoIntervalo(minimo, maximo, quantidade, naoRepetir) {
    if (minimo > maximo) {
        return "O número inicial é maior que o número final."
    }
    if (naoRepetir && quantidade > maximo - minimo + 1) {
        return "Quantidade insuficiente de números disponíveis."
    }
    return null
}

function sortearNumeros(quantidade, minimo, maximo, naoRepetir) {
    const numerosSorteados = []

    while (numerosSorteados.length < quantidade) {
        const numeroAleatorio = Math.floor(Math.random() * (maximo - minimo + 1) + minimo)

        if (!naoRepetir || !numerosSorteados.includes(numeroAleatorio)) {
            numerosSorteados.push(numeroAleatorio)
        }
    }
    return numerosSorteados
}

function exibirResultado(listaCompleta, contador) {
    rodada.textContent = `${contador}º Resultado`
    const intervaloAnimacao = Math.min(1.5, 5 / listaCompleta.length)
    areaResultado.style.setProperty("--intervalo",`${intervaloAnimacao}s`)

    
    listaCompleta.forEach((numero, index) => {
        const span = document.createElement("span")
        span.textContent = numero
        if (numero >= 100) {
            span.classList.add("longo")
        }
        span.classList.add("numero")
        span.style.setProperty("--indice", index)
        
        areaResultado.append(span)

    });
}
