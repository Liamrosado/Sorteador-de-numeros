//Seleciona as listas principais do Formulário
const form = document.querySelector("form")
const listCampos = document.querySelectorAll(".campos input")

console.log(listCampos)

form.onsubmit = (event) =>{
    event.preventDefault()

    validacaoMinMax(event)
}





function validacaoMinMax(event){
    try {
        if(listCampos[2].value > listCampos[1].value){
            return event
        }
        else{
            alert("Não foi possivel sortear: Números iguais ou incompativeis")
        }
    }catch (error) {
        console.log(error)
        alert("Erro de validação...")
    }
}
