

document.getElementById("apoio").addEventListener("submit", function(event) {
    event.preventDefault();

    document.getElementById("popup").style.display = "flex";

    this.reset();
});

document.getElementById("fecharPopup").addEventListener("click", () => {
    document.getElementById("popup").style.display = "none";
});

const jogadores = document.querySelectorAll(".jogador");

jogadores.forEach(jogador => {
    jogador.addEventListener("click", () => {

        jogadores.forEach(j => {
            j.style.border = "none";
        });

        jogador.style.border = "4px solid #FFD700";
    });
});

jogadores.forEach(jogador => {

    jogador.addEventListener("click", () => {

        jogadores.forEach(j => {
            j.classList.remove("ativo");
            j.classList.add("apagado");
        });

        jogador.classList.remove("apagado");
        jogador.classList.add("ativo");

    });

});

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

    card.addEventListener("click", () => {

        const data = card.querySelector(".data-jogo");
        const placar = card.querySelector(".placar");

        if(placar.style.display === "none"){
            placar.style.display = "block";
            data.style.display = "none";
        } else {
            placar.style.display = "none";
            data.style.display = "inline-block";
        }

    });

});

document.addEventListener("mousemove", (e) => {
    bola.style.left = e.clientX + "px";
    bola.style.top = e.clientY + "px";
});

jogador.addEventListener("click", () => {

    for(let i = 0; i < 15; i++){

        const estrela = document.createElement("span");

        estrela.innerHTML = "⭐";

        estrela.style.position = "fixed";
        estrela.style.left = Math.random() * window.innerWidth + "px";
        estrela.style.top = Math.random() * window.innerHeight + "px";

        document.body.appendChild(estrela);

        setTimeout(() => estrela.remove(), 1000);
    }

});

