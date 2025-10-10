fetch("/data/quizz.json")
  .then(res => res.json())
  .then(preguntas => {
    let index = 0;
    let respuestasUsuario = [];
    const quiz = document.getElementById("quiz");

    function mostrarPregunta() {
      if (index >= preguntas.length) {
        mostrarResultados();
        return;
      }

      const p = preguntas[index];
      quiz.innerHTML = `
        <h2 class="text-xl font-bold mb-6">${index + 1}. ${p.pregunta}</h2>
        <div class="space-y-3">
          ${p.opciones.map(op => `
            <label class="block bg-indigo-100 hover:bg-indigo-200 cursor-pointer p-3 rounded-lg shadow transition">
              <input type="radio" name="respuesta" value="${op}" class="mr-2"> 
              ${op}
            </label>
          `).join("")}
        </div>
        <div class="mt-6 flex justify-between">
          <button onclick="retroceder()" class="bg-gray-400 cursor-pointer hover:bg-gray-500 text-white px-4 py-2 rounded-lg shadow">⬅ Anterior</button>
          <button id="siguiente" class="bg-indigo-500 cursor-pointer hover:bg-indigo-600 text-white px-6 py-2 rounded-lg shadow">Siguiente ➡</button>
        </div>
      `;

      document.getElementById("siguiente").addEventListener("click", () => {
        let seleccion = document.querySelector("input[name='respuesta']:checked");
        if (!seleccion) {
          alert("Debes seleccionar una respuesta antes de continuar");
          return;
        }
        respuestasUsuario[index] = seleccion.value;
        index++;
        mostrarPregunta();
      });
    }

    function retroceder() {
      if (index > 0) {
        index--;
        mostrarPregunta();
      }
    }

    function mostrarResultados() {
      let correctas = 0;
      let detalle = "";

      preguntas.forEach((p, i) => {
        const correcta = p.respuesta === respuestasUsuario[i];
        if (correcta) correctas++;

        detalle += `
          <div class="p-4 mb-4 rounded-lg ${correcta ? 'bg-green-100' : 'bg-red-100'}">
            <p class="font-bold">${i + 1}. ${p.pregunta}</p>
            <p>Tu respuesta: <span class="${correcta ? 'text-green-700' : 'text-red-700'}">${respuestasUsuario[i] || "Sin responder"}</span></p>
            <p>Respuesta correcta: <span class="text-green-700">${p.respuesta}</span></p>
          </div>
        `;
      });

      quiz.innerHTML = `
        <h2 class="text-2xl font-bold mb-6">📊 Resultados</h2>
        <p class="mb-6">Obtuviste <span class="font-bold">${correctas}</span> de <span class="font-bold">${preguntas.length}</span> correctas ✅</p>
        <div class="overflow-y-auto max-h-96 p-2">${detalle}</div>
        <div class="mt-6 flex gap-4">
          <button onclick="location.reload()" class="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg shadow">🔄 Reintentar</button>
          <button onclick="window.location.href='index.html'" class="bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg shadow">🏠 Menú Principal</button>
        </div>
      `;
    }

    mostrarPregunta();
  });
