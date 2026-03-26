let lembretes = [

    {
        nome: "Hidratação da Jiboia",
        desc: "Regar levemente a jiboia mantendo o solo úmido.",
        data: "06/03/2026",
        hora: "08:30"
    },

    {
        nome: "Nutrição das Orquídeas",
        desc: "Aplicar fertilizante quinzenal para estimular a floração.",
        data: "10/03/2026",
        hora: "17:00"
    },

    {
        nome: "Banho de Sol das Suculentas",
        desc: "Girar os vasos para receber luz uniforme.",
        data: "12/03/2026",
        hora: "09:15"
    }

]

function render() {

    let lista = document.getElementById("listaLembretes")
    let removerSelect = document.getElementById("removerSelect")
    let editarSelect = document.getElementById("editarSelect")

    lista.innerHTML = ""
    removerSelect.innerHTML = ""
    editarSelect.innerHTML = ""

    lembretes.forEach((l, i) => {

        lista.innerHTML += `
<div class="card">

<div>
<h3>${l.nome}</h3>
<p>${l.desc}</p>
</div>

<div class="data">
<p>Data: ${l.data}</p>
<p>Horário: ${l.hora}</p>
</div>

</div>
`

        removerSelect.innerHTML += `<option value="${i}">${l.nome}</option>`
        editarSelect.innerHTML += `<option value="${i}">${l.nome}</option>`

    })

}

function adicionar() {

    let nome = document.getElementById("nomeAdd").value
    let data = document.getElementById("dataAdd").value
    let desc = document.getElementById("descAdd").value

    if (nome === "") return

    lembretes.push({
        nome: nome,
        desc: desc,
        data: data,
        hora: "--:--"
    })

    render()

}

function remover() {

    let index = document.getElementById("removerSelect").value

    lembretes.splice(index, 1)

    render()

}

function editar() {

    let index = document.getElementById("editarSelect").value
    let nome = document.getElementById("novoNome").value
    let desc = document.getElementById("novaDesc").value

    if (nome !== "") lembretes[index].nome = nome
    if (desc !== "") lembretes[index].desc = desc

    render()

}

render()