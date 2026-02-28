const words = ["PROPOSTA", "MARKETING", "RESULTADOS"]; // troque aqui
const changingWord = document.getElementById("changing-word");

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

function typeEffect() {
  const currentWord = words[wordIndex];

  if (!isDeleting) {
    // Digitando
    changingWord.textContent = currentWord.substring(0, letterIndex + 1);
    letterIndex++;

    if (letterIndex === currentWord.length) {
      setTimeout(() => (isDeleting = true), 1200);
    }
  } else {
    // Apagando
    changingWord.textContent = currentWord.substring(0, letterIndex - 1);
    letterIndex--;

    if (letterIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }

  setTimeout(typeEffect, isDeleting ? 60 : 100);
}

typeEffect();
