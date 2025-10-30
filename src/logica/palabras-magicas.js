// === Banco de imágenes con sus nombres ===
const preguntas = [
  { imagen: "🍎", opciones: ["manzana", "pera", "banana"], correcta: "manzana" },
  { imagen: "🐶", opciones: ["gato", "conejo", "perro"], correcta: "perro" },
  { imagen: "🚗", opciones: ["avión", "bicicleta", "carro"], correcta: "carro" },
  { imagen: "🌞", opciones: ["luna", "estrella", "sol"], correcta: "sol" },
  { imagen: "🍌", opciones: ["pera", "banana", "uva"], correcta: "banana" },
  { imagen: "🐱", opciones: ["perro", "ratón", "gato"], correcta: "gato" }
];

let preguntaActual = 0;
let puntaje = 0;

// === Referencias al DOM ===
const contenedorImagen = document.getElementById("contenedor-imagen");
const opcionesElemento = document.getElementById("opciones");
const puntajeElemento = document.getElementById("puntaje");
const btnSiguiente = document.getElementById("btnSiguiente");
const btnReiniciar = document.getElementById("btnReiniciar");
const btnTerminar = document.getElementById("btnTerminar");
const resultadoElemento = document.getElementById("resultado");

// === Mostrar pregunta ===
function mostrarPregunta() {
  const pregunta = preguntas[preguntaActual];
  contenedorImagen.textContent = pregunta.imagen;
  opcionesElemento.innerHTML = "";

  pregunta.opciones.forEach(opcion => {
    const boton = document.createElement("button");
    boton.textContent = opcion;
    boton.className =
      "bg-yellow-500 text-white py-2 rounded-lg hover:bg-yellow-600 transition";
    boton.onclick = () => verificarRespuesta(opcion);
    opcionesElemento.appendChild(boton);
  });
}

// === Verificar respuesta ===
function verificarRespuesta(respuesta) {
  const pregunta = preguntas[preguntaActual];
  const botones = document.querySelectorAll("#opciones button");

  botones.forEach(boton => {
    boton.disabled = true;
    if (boton.textContent === pregunta.correcta) {
      boton.classList.replace("bg-yellow-500", "bg-green-600");
    } else if (boton.textContent === respuesta) {
      boton.classList.replace("bg-yellow-500", "bg-red-600");
    }
  });

  if (respuesta === pregunta.correcta) {
    puntaje++;
    puntajeElemento.textContent = puntaje;
    resultadoElemento.textContent = "✅ ¡Muy bien!";
  } else {
    resultadoElemento.textContent = "❌ Intenta la siguiente.";
  }

  btnSiguiente.classList.remove("hidden");
}

// === Siguiente ===
btnSiguiente.addEventListener("click", () => {
  preguntaActual++;
  resultadoElemento.textContent = "";

  if (preguntaActual < preguntas.length) {
    mostrarPregunta();
    btnSiguiente.classList.add("hidden");
  } else {
    mostrarResultado();
  }
});

// === Resultado final ===
function mostrarResultado() {
  contenedorImagen.textContent = "🎉";
  opcionesElemento.innerHTML = "";
  resultadoElemento.textContent = `Tu puntaje final es ${puntaje}/${preguntas.length}!`;
  btnSiguiente.classList.add("hidden");
  btnReiniciar.classList.remove("hidden");
  btnTerminar.classList.add("hidden");
}

// === Reiniciar ===
btnReiniciar.addEventListener("click", () => {
  preguntaActual = 0;
  puntaje = 0;
  puntajeElemento.textContent = 0;
  resultadoElemento.textContent = "";
  btnReiniciar.classList.add("hidden");
  btnTerminar.classList.remove("hidden");
  mostrarPregunta();
});

// === Terminar ===
btnTerminar.addEventListener("click", () => {
  window.location.href = "index.html";
});

// === Iniciar ===
mostrarPregunta();
