window.onload = function () {
    const usuarioLogado = JSON.parse(localStorage.getItem("usuarioLogado"));
    const btnLogin = document.getElementById("btnLogin");
    const userName = document.getElementById("userName");

    if (usuarioLogado) {
        btnLogin.style.display = "none";
        userName.style.display = "inline-block";
        userName.textContent = usuarioLogado.nome;
    } else {
        btnLogin.style.display = "inline-block";
        userName.style.display = "none";
    }
};
