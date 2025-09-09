const campeao = JSON.parse(localStorage.getItem("campeaoSelecionado"));

if (campeao) {
    document.getElementById("foto").src = campeao.foto;
    document.getElementById("nome").textContent = campeao.nome;
    document.getElementById("funcao").textContent = campeao.funcao;
    document.getElementById("descricao").textContent = campeao.descricao;
} else {
    document.body.innerHTML = "<h2>Nenhum campeão selecionado!</h2>";
}

function voltar() {
    window.location.href = "/HTML/heros.html";
}
