
document.addEventListener("DOMContentLoaded", function () {

    const lacre = document.getElementById("lacre");
    const envelope = document.getElementById("envelope");
    const instrucao = document.getElementById("instrucao");

    const botaoCarta = document.getElementById("botaoCarta");
    const inicio = document.getElementById("inicio");
    const paginaCarta = document.getElementById("paginaCarta");
    const botaoVoltar = document.getElementById("botaoVoltar");

    // ABRIR O ENVELOPE

    lacre.addEventListener("click", function () {

        envelope.classList.add("aberto");

        lacre.disabled = true;

        instrucao.textContent = "Uma lembrança está esperando por você...";

        setTimeout(function () {
            botaoCarta.classList.add("visivel");
        }, 1600);

    });

    // ABRIR A PÁGINA DA CARTA

    botaoCarta.addEventListener("click", function () {

        inicio.style.display = "none";
        paginaCarta.classList.add("visivel");

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    // VOLTAR AO ENVELOPE

    botaoVoltar.addEventListener("click", function () {

        paginaCarta.classList.remove("visivel");
        inicio.style.display = "flex";

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

});
