fetch("/data/quizz.json")
  .then(res => res.json())
  .then(preguntas => {
    let index = 0;
    let score = 0;
    const quizDiv = document.getElementById("quiz");

    function mostrarPregunta() {
      if (index >= preguntas.length) {
        quizDiv.innerHTML = `<h2 class="text-xl">Terminaste 🎉</h2>
          <p>Puntaje: ${score}/${preguntas.length}</p>`;
        return;
      }
      const p = preguntas[index];
      quizDiv.innerHTML = `
        <h2 class="font-bold text-lg mb-4">${p.pregunta}</h2>
        ${p.opciones.map(op => `
          <button class="block w-full bg-blue-500 text-white py-2 rounded-xl mb-2 hover:bg-blue-600" data-resp="${op}">
            ${op}
          </button>`).join("")}
      `;
      document.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", e => {
          if (e.target.dataset.resp === p.respuesta) score++;
          index++;
          mostrarPregunta();
        });
      });
    }
    mostrarPregunta();
  });
