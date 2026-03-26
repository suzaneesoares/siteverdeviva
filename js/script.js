function abrirCurso(nome) {

    document.getElementById("modal").style.display = "flex";

    document.getElementById("tituloModal").innerText = nome;

}


function fecharModal() {

    document.getElementById("modal").style.display = "none";

}



const pesquisa = document.getElementById("pesquisa");

pesquisa.addEventListener("keyup", function () {

    let texto = pesquisa.value.toLowerCase();

    let cursos = document.querySelectorAll(".card");

   
});