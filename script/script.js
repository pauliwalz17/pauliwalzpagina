const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // observer.unobserve(entry.target); // Opcional: para que la animación solo ocurra una vez
    } else {
      entry.target.classList.remove('visible'); // Opcional: si quieres que se esconda al salir de la vista
    }
  });
});

const hiddenElements = document.querySelectorAll('.hidden');
hiddenElements.forEach((el) => observer.observe(el));



const shapes = [
  '<div class="shape circle"></div>',
  '<div class="shape square"></div>',
  '<div class="shape triangle"></div>',
  '<div class="shape rectangle"></div>',
  '<div class="shape semicircle"></div>',
  '<div class="shape rhombus"></div>',
  '<div class="shape hexagon"></div>',
  '<div class="shape star"></div>',
  '<div class="shape ellipse"></div>',
  '<div class="shape triangle-down"></div>',
  '<div class="shape cross"></div>',
  '<div class="shape line"></div>'
];

// duplicamos y mezclamos las cartas
let cards = [...shapes, ...shapes];
cards = cards.sort(() => 0.5 - Math.random());

const board = document.getElementById("gameBoard");
let firstCard = null;
let lockBoard = false;
let pairsFound = 0;
let moves = 0;

// renderizamos las cartas en el tablero
cards.forEach(shape => {
  const card = document.createElement("div");
  card.classList.add("card");
  card.dataset.shape = shape;
  card.innerHTML = "";
  board.appendChild(card);

  card.addEventListener("click", flipCard);
});

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add("flipped");
  this.innerHTML = this.dataset.shape;

  if (!firstCard) {
    firstCard = this;
  } else {
    // cada vez que se gira la segunda carta, cuenta como un movimiento
    moves++;
    document.getElementById("movesCounter").textContent = `Movimientos: ${moves}`;

    if (this.dataset.shape === firstCard.dataset.shape) {
      // match: bloquear cartas
      this.classList.add("matched");
      firstCard.classList.add("matched");
      firstCard = null;
      pairsFound++;

      // si ganaste todas las parejas
      if (pairsFound === shapes.length) {
        setTimeout(() => {
          document.getElementById("finalScore").textContent =
            `Lo lograste en ${moves} movimientos 👏`;
          document.getElementById("winMessage").classList.remove("hidden");
        }, 500);
      }
    } else {
      lockBoard = true;
      setTimeout(() => {
        this.classList.remove("flipped");
        this.innerHTML = "";
        firstCard.classList.remove("flipped");
        firstCard.innerHTML = "";
        firstCard = null;
        lockBoard = false;
      }, 1000);
    }
  }
}

// reiniciar el juego
function restartGame() {
  location.reload();
}


