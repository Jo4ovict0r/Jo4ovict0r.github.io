const body = document.querySelector("body");
const projetos = document.querySelectorAll(".projeto")

let projetosID = {
    1: {nome:"Clima", id:1},
    2: {nome:"Hora", id:2}
}


let projetoClima = document.getElementById("clima");

function criarmodal(projeto){
    console.log("Criando modal de: " + projeto.nome)
    const modal = document.createElement("dialog")
    modal.id = projeto.id
    modal.textContent = projeto.nome;
    const btn = document.createElement("button")
    btn.classList.add("btn-modal")
    btn.textContent = "X"
    modal.appendChild(document.createElement("div"))

    modal.appendChild(btn)
    btn.addEventListener("click", () => modal.close())

    body.append(modal)
}

function abrirProjeto(id){
    criarmodal(projetos[id])
    modal.showModal()
}

projetos.forEach(projeto => {
    id = projeto.dataset.id;
    criarmodal(projetosID[id])
})

projetos.forEach(projeto => {
    projeto.addEventListener("click", () => {
        const modal = document.getElementById(projeto.dataset.id);
        modal.showModal()
    })
})

