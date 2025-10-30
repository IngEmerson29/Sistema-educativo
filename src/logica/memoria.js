const animales = [
  "gato", "perro", "elefante", "leon",
  "zorro", "tigre", "conejo", "oso"
];

let seleccionadas = [];
let bloqueado = false;

const tablero = document.getElementById("tablero");
const mensaje = document.getElementById("mensaje");

function iniciarJuego() {
  mensaje.classList.add("hidden");
  tablero.innerHTML = "";
  const cartas = [...animales, ...animales] // duplicamos las cartas
    .sort(() => 0.5 - Math.random());

  cartas.forEach(animal => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <div class="inner" data-animal="${animal}">
        <div class="front flex items-center justify-center text-3xl">❓</div>
        <div class="back flex items-center justify-center">
          <img src="/img/animales/${animal}.png" alt="${animal}" class="w-16 h-16">
        </div>
      </div>
    `;
    tablero.appendChild(card);
  });

  document.querySelectorAll(".inner").forEach(c => c.addEventListener("click", girarCarta));
}

function girarCarta() {
  if (bloqueado || this.classList.contains("acertada")) return;

  this.classList.add("flip");
  seleccionadas.push(this);

  if (seleccionadas.length === 2) {
    bloqueado = true;
    const [c1, c2] = seleccionadas;
    const a1 = c1.dataset.animal;
    const a2 = c2.dataset.animal;

    if (a1 === a2) {
      c1.classList.add("acertada");
      c2.classList.add("acertada");
      seleccionadas = [];
      bloqueado = false;
      verificarVictoria();
    } else {
      setTimeout(() => {
        c1.classList.remove("flip");
        c2.classList.remove("flip");
        seleccionadas = [];
        bloqueado = false;
      }, 1000);
    }
  }
}

function verificarVictoria() {
  const todas = document.querySelectorAll(".inner");
  const acertadas = document.querySelectorAll(".acertada");
  if (todas.length === acertadas.length) {
    mensaje.textContent = "🎉 ¡Muy bien! Has encontrado todas las parejas 🐾";
    mensaje.classList.remove("hidden");
  }
}

document.getElementById("reiniciar").addEventListener("click", iniciarJuego);

iniciarJuego();
