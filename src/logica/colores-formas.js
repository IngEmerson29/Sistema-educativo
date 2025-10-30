// === Juego: Colores y Formas ===

// Preguntas y respuestas
const preguntas = [
  {
    texto: "¿Cuál es el color rojo?",
    opciones: ["rojo", "azul", "verde"],
    correcta: "rojo"
  },
  {
    texto: "¿Cuál es el color azul?",
    opciones: ["amarillo", "azul", "rojo"],
    correcta: "azul"
  },
  {
    texto: "¿Cuál es el color verde?",
    opciones: ["verde", "rojo", "azul"],
    correcta: "verde"
  },
  {
    texto: "¿Cuál es el círculo?",
    opciones: ["circulo", "cuadrado", "triangulo"],
    correcta: "circulo"
  },
  {
    texto: "¿Cuál es el cuadrado?",
    opciones: ["triangulo", "cuadrado", "circulo"],
    correcta: "cuadrado"
  }
];

// Elementos del DOM
let indice = 0;
const preguntaEl = document.getElementById("pregunta");
const opcionesEl = document.getElementById("opciones");
const mensajeEl = document.getElementById("mensaje");
const siguienteBtn = document.getElementById("siguienteBtn");
const finalEl = document.getElementById("final");
const contenedor = document.getElementById("contenedor");

// Mostrar pregunta
function mostrarPregunta() {
  const actual = preguntas[indice];
  preguntaEl.textContent = actual.texto;
  mensajeEl.textContent = "";
  siguienteBtn.classList.add("hidden");
  opcionesEl.innerHTML = "";

  actual.opciones.forEach(op => {
    const div = document.createElement("div");
    div.classList.add(
      "w-20", "h-20", "rounded-2xl", "flex", "items-center", "justify-center",
      "cursor-pointer", "shadow-md", "hover:scale-110", "transition-all", "border-4", "border-white"
    );

    // Colores
    if (["rojo", "azul", "verde", "amarillo"].includes(op)) {
      const colores = {
        rojo: "bg-red-500",
        azul: "bg-blue-500",
        verde: "bg-green-500",
        amarillo: "bg-yellow-400"
      };
      div.classList.add(colores[op]);
    }

    // Formas
    else if (op === "circulo") {
      div.classList.add("bg-pink-400", "rounded-full");
    } else if (op === "cuadrado") {
      div.classList.add("bg-blue-400");
    } else if (op === "triangulo") {
      div.classList.remove("w-20", "h-20");
      div.classList.add("w-0", "h-0");
      div.style.borderLeft = "40px solid transparent";
      div.style.borderRight = "40px solid transparent";
      div.style.borderBottom = "80px solid #FACC15";
      div.style.background = "none";
    }

    div.addEventListener("click", () => verificarRespuesta(op));
    opcionesEl.appendChild(div);
  });
}

// Verificar respuesta
function verificarRespuesta(opcion) {
  const actual = preguntas[indice];
  if (opcion === actual.correcta) {
    mensajeEl.textContent = "🎉 ¡Muy bien!";
    mensajeEl.classList.remove("text-red-500");
    mensajeEl.classList.add("text-green-600");
    siguienteBtn.classList.remove("hidden");
  } else {
    mensajeEl.textContent = "❌ ¡Intenta otra vez!";
    mensajeEl.classList.remove("text-green-600");
    mensajeEl.classList.add("text-red-500");
  }
}

// Siguiente pregunta
siguienteBtn.addEventListener("click", () => {
  indice++;
  if (indice < preguntas.length) {
    mostrarPregunta();
  } else {
    contenedor.classList.add("hidden");
    finalEl.classList.remove("hidden");
  }
});

// Iniciar
mostrarPregunta();
