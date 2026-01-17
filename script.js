function login() {
    const perfil = document.getElementById("perfil").value;
    localStorage.setItem("perfil", perfil);
    window.location.href = "painel.html";
}

window.onload = function() {
    const perfil = localStorage.getItem("perfil");

    if (perfil === "coordenador") {
        document.getElementById("jornalista").style.display = "none";
    }

    if (perfil === "jornalista") {
        document.getElementById("coordenador").style.display = "none";
    }
};