//Seleciona os principais eventos e inputs do Formulário
const form = document.querySelector("form")
const listCampos = document.querySelectorAll(".campos input")
const verificado = document.getElementById("unicos")

// Seleciona as partes mais importantes da estrutura
const resultado = document.getElementById("resultado")
const output = document.querySelector(`[aria-label="Números sorteados"]`)
const rodada = document.getElementById("rodada")
const voltar = document.getElementById("voltar")

// Variavel reutilizavel com incrementação
let contador = 0


form.onsubmit = (event) =>{
    event.preventDefault()
    const quantity = Number(listCampos[0].value)
    const min = Number(listCampos[1].value)
    const max = Number(listCampos[2].value)
    const listaCompleta = []
    const erro = validacaoIntervalo(min, max, quantity, verificado)
    
    if(erro){
        alert(erro)
    }else{
        sortearNumeros(quantity, min, max, listaCompleta)
        form.setAttribute("hidden", "hidden")
        resultado.removeAttribute("hidden")
        contador++
        exibirResultado(listaCompleta, contador)
    }   
}

function exibirResultado(listaCompleta, contador){
    rodada.textContent = `${contador}º Resultado`

    listaCompleta.forEach((numero ,index) => {
        const span = document.createElement("span")
        span.textContent = numero
        if(numero >= 100){
            span.classList.add("longo")
        }
        span.classList.add("numero")
        span.style.setProperty("--indice", index)

        output.append(span)

    });
}

voltar.onclick = () =>{ 
    resultado.setAttribute("hidden", "hidden")
    form.removeAttribute("hidden")
    output.textContent = ""
}


function sortearNumeros(quantity, min, max, listaCompleta){  
    while(listaCompleta.length < quantity){
        const numeroAleatorio = Math.floor(Math.random() * (max - min + 1) + min)

        if(!verificado.checked || !listaCompleta.includes(numeroAleatorio)){
            listaCompleta.push(numeroAleatorio)
        }
    }
}

function validacaoIntervalo(min, max, quantity, verificado){
    if(min > max){
        return "O número inicial é maior que o número final."
    }
    if(verificado.checked && quantity > max - min + 1){
        return "Quantidade insuficiente de números disponíveis."
    }
    return null
}

