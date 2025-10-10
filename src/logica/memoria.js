fetch("/data/memoria.json")
  .then(res => res.json())
  .then(datos => {
    let tablero = document.getElementById("tablero");

    // Duplicar y mezclar cartas
    let cartas = [...datos, ...datos]
      .sort(() => Math.random() - 0.5);

    let seleccionadas = [];
    let bloqueadas = false;

    cartas.forEach((dato, i) => {
      const card = document.createElement("div");
      card.className = "w-32 h-24 bg-blue-400 text-white flex items-center justify-center rounded-lg cursor-pointer text-lg font-bold";
      card.textContent = "?";
      card.dataset.valor = dato.valor;

      card.addEventListener("click", () => {
        if (bloqueadas || card.classList.contains("acertada") || seleccionadas.includes(card)) return;

        card.textContent = dato.texto;
        seleccionadas.push(card);

        if (seleccionadas.length === 2) {
          bloqueadas = true;
          setTimeout(() => {
            if (seleccionadas[0].dataset.valor === seleccionadas[1].dataset.valor) {
              seleccionadas.forEach(c => c.classList.add("acertada", "bg-green-500"));
            } else {
              seleccionadas.forEach(c => c.textContent = "?");
            }
            seleccionadas = [];
            bloqueadas = false;
          }, 800);
        }
      });

      tablero.appendChild(card);
    });
  });
