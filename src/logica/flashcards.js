fetch("/data/flashcards.json")
  .then(res => res.json())
  .then(cards => {
    let index = 0;
    const flashcard = document.getElementById("flashcard");
    const front = flashcard.querySelector(".front");
    const back = flashcard.querySelector(".back");

    function mostrarCard() {
      flashcard.classList.remove("flip"); // Reinicia el estado
      front.textContent = cards[index].frente;
      back.textContent = cards[index].dorso;
    }

    // Click para voltear la tarjeta
    flashcard.addEventListener("click", () => {
      flashcard.classList.toggle("flip");
    });

    // Botones
    document.getElementById("siguiente").addEventListener("click", () => {
      index = (index + 1) % cards.length;
      mostrarCard();
    });

    document.getElementById("anterior").addEventListener("click", () => {
      index = (index - 1 + cards.length) % cards.length;
      mostrarCard();
    });

    mostrarCard();
  });
