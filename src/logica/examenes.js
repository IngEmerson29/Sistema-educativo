fetch("/data/examenes.json")
  .then(res => res.json())
  .then(preguntas => {
    let index = 0;
    let respuestasUsuario = [];
    const contenedor = document.getElementById("contenedor");
    const finalizarBtn = document.getElementById("finalizarBtn");
    const resultadoDiv = document.getElementById("resultado");

    function mostrarPregunta() {
      if (index >= preguntas.length) {
        finalizarBtn.classList.remove("hidden");
        return;
      }

      const p = preguntas[index];
      contenedor.innerHTML = `
        <div class="p-6 border rounded-xl shadow-md bg-white">
          <h2 class="font-bold text-lg mb-4 text-gray-700">${index + 1}. ${p.pregunta}</h2>
          ${p.opciones
            .map(
              (op) => `
            <label class="block cursor-pointer p-2 border rounded-lg mb-2 hover:bg-indigo-50">
              <input type="radio" name="respuesta" value="${op}" class="mr-2"> ${op}
            </label>
          `
            )
            .join("")}
          <button id="siguiente" class="mt-4 w-full cursor-pointer bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition">Siguiente</button>
        </div>
      `;

      document.getElementById("siguiente").addEventListener("click", () => {
        let seleccion = document.querySelector("input[name='respuesta']:checked");
        if (!seleccion) {
          alert("Debes seleccionar una respuesta");
          return;
        }
        respuestasUsuario.push(seleccion.value);
        index++;
        mostrarPregunta();
      });
    }

    function mostrarResultados() {
      let correctas = 0;
      contenedor.innerHTML = `<h2 class="text-2xl font-bold text-indigo-700 mb-6">Resultados del examen</h2>`;

      preguntas.forEach((p, i) => {
        const div = document.createElement("div");
        div.className = "mb-4 p-4 border rounded-lg shadow-sm";

        const titulo = document.createElement("h3");
        titulo.className = "font-semibold text-gray-700 mb-2";
        titulo.textContent = `${i + 1}. ${p.pregunta}`;
        div.appendChild(titulo);

        p.opciones.forEach((op) => {
          const opcionDiv = document.createElement("div");
          opcionDiv.className = "p-2 rounded-lg";

          // Respuesta correcta
          if (op === p.respuesta) {
            opcionDiv.classList.add("bg-green-100", "font-semibold", "text-green-700");
          }

          // Opción seleccionada incorrecta
          if (respuestasUsuario[i] === op && op !== p.respuesta) {
            opcionDiv.classList.add("bg-red-100", "text-red-700");
          }

          opcionDiv.textContent = op;
          div.appendChild(opcionDiv);
        });

        if (respuestasUsuario[i] === p.respuesta) correctas++;

        contenedor.appendChild(div);
      });

      let porcentaje = Math.round((correctas / preguntas.length) * 100);
      let mensaje = "";
      if (porcentaje === 100) mensaje = "🎉 ¡Excelente! Dominas el tema.";
      else if (porcentaje >= 70) mensaje = "👍 ¡Muy bien! Aunque aún puedes mejorar.";
      else mensaje = "Sigue practicando, ¡tú puedes!";

      resultadoDiv.classList.remove("hidden");
      resultadoDiv.innerHTML = `
        <p class="text-lg font-bold text-indigo-600">✅ Correctas: ${correctas} / ${preguntas.length}</p>
        <p class="text-gray-600 mb-2">📊 Porcentaje: ${porcentaje}%</p>
        <p class="italic mb-4">${mensaje}</p>
        <button onclick="location.reload()" class="mt-4 bg-green-500 text-white py-2 px-4 rounded-lg hover:bg-green-600 transition">Reintentar</button>
      `;
    }

    finalizarBtn.addEventListener("click", mostrarResultados);

    mostrarPregunta();
  });
