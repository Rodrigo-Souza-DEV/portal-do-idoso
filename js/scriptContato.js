const btn = document.querySelector("#btn");

btn.addEventListener("click",()=> {
    let nome = document.querySelector("#nome").value;
    let mensagem = document.querySelector("#mensagem").value;
    
    if(nome === "") {
        alert("Preencha o campo de nome!");
        document.querySelector("#nome").value = "";
        document.querySelector("#mensagem").value = "";
        return;
    }
    if(mensagem === "") {
        alert("Preecnha o campo de mensagem!");
        document.querySelector("#nome").value = "";
        document.querySelector("#mensagem").value = "";
        return;
    }

    alert("Mensagem enviada com sucesso!");
    document.querySelector("#nome").value = "";
    document.querySelector("#mensagem").value = "";
})