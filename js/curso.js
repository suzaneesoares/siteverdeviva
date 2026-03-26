function buscar() {

    let valor = document.getElementById("search").value

    if (valor === "") {
        alert("Digite algo para pesquisar")
    } else {
        alert("Você pesquisou: " + valor)
    }

}


// ABRIR MODAL
function agendar() {
    document.getElementById("modal").style.display = "flex"
}


// FECHAR MODAL
function fechar() {
    document.getElementById("modal").style.display = "none"

    location.reload()
}


// CONFIRMAR AGENDAMENTO
function confirmar() {

    let professor = document.getElementById("professor").value
    let horario = document.getElementById("horario").value

    if (professor === "" || horario === "") {
        alert("Escolha o professor e o horário")
        return
    }

    let modalContent = document.getElementById("modalContent")

    modalContent.innerHTML = `
    </h2>Aula Agendada!</h2>
<p style="text-align:center; margin-top:15px;">
Aula agendada com <b>${professor}</b><br>
no horário <b>${horario}</b> com sucesso!
</p>

<div style="display:flex; justify-content:center; margin-top:20px;">
<button onclick="fechar()">OK</button>
</div>
`

}
