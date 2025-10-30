const pregunta = document.getElementById("pregunta");
const botones = document.querySelectorAll(".opcion");
const resultado = document.getElementById("resultado");
const volver = document.getElementById("volver");

let numeroActual = 0;
let correctas = 0;
const totalPreguntas = 10;

// Generar lista de sumas aleatorias (nivel intermedio)
const preguntas = Array.from({ length: totalPreguntas }, () => {
  const num1 = Math.floor(Math.random() * 50) + 10; // 10 - 60
  const num2 = Math.floor(Math.random() * 50) + 10;
  const correcta = num1 + num2;

  // Crear 2 respuestas incorrectas
  let incorrecta1 = correcta + Math.floor(Math.random() * 10) + 1;
  let incorrecta2 = correcta - Math.floor(Math.random() * 10) - 1;
  if (incorrecta2 < 0) incorrecta2 = correcta + 5;

  const opciones = [correcta, incorrecta1, incorrecta2].sort(() => Math.random() - 0.5);
  return { num1, num2, correcta, opciones };
});

function mostrarPregunta() {
  if (numeroActual < totalPreguntas) {
    const p = preguntas[numeroActual];
    pregunta.textContent = `¿Cuánto es ${p.num1} + ${p.num2}?`;
    botones.forEach((btn, i) => (btn.textContent = p.opciones[i]));
    resultado.textContent = "";
  } else {
    pregunta.textContent = `🎉 ¡Juego terminado!`;
    resultado.textContent = `Aciertos: ${correctas} de ${totalPreguntas}`;
    botones.forEach(btn => (btn.style.display = "none"));
  }
}

botones.forEach(btn => {
  btn.addEventListener("click", e => {
    const valor = Number(e.target.textContent);
    const p = preguntas[numeroActual];

    if (valor === p.correcta) {
      resultado.textContent = "✅ ¡Correcto!";
      resultado.classList.add("text-green-600");
      correctas++;
    } else {
      resultado.textContent = `❌ Incorrecto. La respuesta era ${p.correcta}`;
      resultado.classList.add("text-red-600");
    }

    numeroActual++;
    setTimeout(mostrarPregunta, 1000);
  });
});

volver.addEventListener("click", () => {
  window.location.href = "index.html"; // Cambia si tu archivo principal tiene otro nombre
});

mostrarPregunta();
