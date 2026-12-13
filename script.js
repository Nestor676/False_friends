// False Friends Quiz
// Each question contains the English meaning and the Spanish word that may cause confusion.

const questions = [
  {
    word: "actually",
    sentence: "Actually, I prefer tea to coffee.",
    options: ["Actualmente", "En realidad", "Exactamente"],
    answer: 1,
    misleading: "actualmente",
    explanation: '"Actually" means "en realidad" or "de hecho". It does not mean "actualmente".'
  },
  {
    word: "library",
    sentence: "I borrowed this book from the library.",
    options: ["Librería", "Biblioteca", "Laboratorio"],
    answer: 1,
    misleading: "librería",
    explanation: '"Library" is a place where you can borrow or read books: "biblioteca". A shop that sells books is a "bookshop" or "bookstore".'
  },
  {
    word: "embarrassed",
    sentence: "She felt embarrassed when she forgot his name.",
    options: ["Embarazada", "Avergonzada", "Enfadada"],
    answer: 1,
    misleading: "embarazada",
    explanation: '"Embarrassed" means "avergonzado/a". "Embarazada" is "pregnant" in English.'
  },
  {
    word: "sensible",
    sentence: "It was sensible to take an umbrella.",
    options: ["Sensible", "Sensato", "Sensible al tacto"],
    answer: 1,
    misleading: "sensible",
    explanation: '"Sensible" means "sensato/a" or "prudente". The Spanish adjective "sensible" is usually "sensitive".'
  },
  {
    word: "carpet",
    sentence: "There is a large carpet on the living-room floor.",
    options: ["Carpeta", "Alfombra", "Carta"],
    answer: 1,
    misleading: "carpeta",
    explanation: '"Carpet" means "alfombra". A folder for documents is called a "folder".'
  },
  {
    word: "constipated",
    sentence: "He ate more fruit because he was constipated.",
    options: ["Resfriado", "Estreñido", "Cansado"],
    answer: 1,
    misleading: "constipado",
    explanation: '"Constipated" means "estreñido". The Spanish "estar constipado" (having a cold) is "to have a cold".'
  },
  {
    word: "deception",
    sentence: "The story was based on a deception.",
    options: ["Decepción", "Engaño", "Decisión"],
    answer: 1,
    misleading: "decepción",
    explanation: '"Deception" means "engaño". The Spanish word "decepción" is usually "disappointment".'
  },
  {
    word: "exit",
    sentence: "Please use the emergency exit.",
    options: ["Éxito", "Salida", "Examen"],
    answer: 1,
    misleading: "éxito",
    explanation: '"Exit" means "salida". The Spanish word "éxito" is "success".'
  },
  {
    word: "fabric",
    sentence: "This fabric is soft and comfortable.",
    options: ["Fábrica", "Tela o tejido", "Fabricante"],
    answer: 1,
    misleading: "fábrica",
    explanation: '"Fabric" means "tela" or "tejido". A factory is called a "factory".'
  },
  {
    word: "lecture",
    sentence: "We have a history lecture this afternoon.",
    options: ["Lectura", "Conferencia o clase magistral", "Literatura"],
    answer: 1,
    misleading: "lectura",
    explanation: '"Lecture" means "conferencia" or "clase magistral". The Spanish "lectura" is "reading".'
  },
  {
    word: "notice",
    sentence: "Did you notice the new sign on the door?",
    options: ["Noticia", "Darse cuenta de / advertir", "Anotar"],
    answer: 1,
    misleading: "noticia",
    explanation: '"To notice" means "darse cuenta de" or "advertir". A piece of news is a "news item".'
  },
  {
    word: "support",
    sentence: "My friends support me when I have a problem.",
    options: ["Soportar", "Apoyar", "Sustituir"],
    answer: 1,
    misleading: "soportar",
    explanation: '"To support" usually means "apoyar". The Spanish verb "soportar" (to tolerate) is often "to put up with".'
  }
];

const questionCounter = document.getElementById("question-counter");
const scoreDisplay = document.getElementById("score");
const progressFill = document.getElementById("progress-fill");
const progressTrack = document.getElementById("progress-track");
const sentenceElement = document.getElementById("sentence");
const optionsElement = document.getElementById("options");
const feedbackElement = document.getElementById("feedback");
const checkButton = document.getElementById("check-button");
const nextButton = document.getElementById("next-button");
const questionArea = document.getElementById("question-area");
const resultArea = document.getElementById("result-area");
const finalScore = document.getElementById("final-score");
const resultMessage = document.getElementById("result-message");
const restartButton = document.getElementById("restart-button");

let currentQuestion = 0;
let score = 0;
let selectedOption = null;
let answered = false;
let currentOptions = [];

// Shuffle an array using the Fisher-Yates algorithm.
function shuffleOptions(options) {
  const shuffled = [...options];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const randomIndex = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[randomIndex]] = [shuffled[randomIndex], shuffled[i]];
  }
  return shuffled;
}

function showQuestion() {
  const question = questions[currentQuestion];

  // Keep track of the correct answer while randomising the visible order.
  currentOptions = shuffleOptions(
    question.options.map((text, index) => ({
      text,
      isCorrect: index === question.answer
    }))
  );

  selectedOption = null;
  answered = false;
  questionCounter.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  scoreDisplay.textContent = `Score: ${score}`;
  progressFill.style.width = `${(currentQuestion / questions.length) * 100}%`;
  progressTrack.setAttribute("aria-valuenow", currentQuestion);

  // Highlight the target word in the sentence without inserting HTML from user input.
  sentenceElement.replaceChildren();
  const sentenceParts = question.sentence.split(new RegExp(`(${question.word})`, "i"));
  sentenceParts.forEach(part => {
    if (part.toLowerCase() === question.word) {
      const strong = document.createElement("strong");
      strong.textContent = part;
      sentenceElement.appendChild(strong);
    } else {
      sentenceElement.appendChild(document.createTextNode(part));
    }
  });

  optionsElement.replaceChildren();
  currentOptions.forEach((option, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "option";
    button.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + index)}</span>`;
    const label = document.createElement("span");
    label.textContent = option.text;
    button.appendChild(label);
    button.addEventListener("click", () => selectOption(index));
    optionsElement.appendChild(button);
  });

  feedbackElement.hidden = true;
  feedbackElement.textContent = "";
  feedbackElement.className = "feedback";
  checkButton.hidden = false;
  checkButton.disabled = true;
  nextButton.hidden = true;
}

function selectOption(index) {
  if (answered) return;
  selectedOption = index;

  [...optionsElement.children].forEach((button, buttonIndex) => {
    button.classList.toggle("selected", buttonIndex === index);
  });
  checkButton.disabled = false;
}

function checkAnswer() {
  if (selectedOption === null || answered) return;

  answered = true;
  const question = questions[currentQuestion];
  const isCorrect = currentOptions[selectedOption].isCorrect;

  if (isCorrect) score++;

  [...optionsElement.children].forEach((button, index) => {
    button.disabled = true;
    if (currentOptions[index].isCorrect) button.classList.add("correct");
    if (index === selectedOption && !isCorrect) button.classList.add("incorrect");
  });

  scoreDisplay.textContent = `Score: ${score}`;
  feedbackElement.hidden = false;
  feedbackElement.className = `feedback ${isCorrect ? "correct-feedback" : "incorrect-feedback"}`;

  const heading = document.createElement("strong");
  heading.textContent = isCorrect ? "Correct!" : "Not quite!";
  const explanation = document.createElement("p");
  explanation.textContent = question.explanation;
  const misleading = document.createElement("p");
  misleading.textContent = `Misleading Spanish word: "${question.misleading}".`;
  feedbackElement.append(heading, explanation, misleading);

  checkButton.hidden = true;
  nextButton.hidden = false;
  nextButton.textContent = currentQuestion === questions.length - 1 ? "See my results" : "Next question";
}

function goToNextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  questionArea.hidden = true;
  resultArea.hidden = false;
  progressFill.style.width = "100%";
  progressTrack.setAttribute("aria-valuenow", questions.length);
  questionCounter.textContent = "Completed";
  scoreDisplay.textContent = `Score: ${score}`;

  finalScore.textContent = `You scored ${score} out of ${questions.length}`;
  const percentage = (score / questions.length) * 100;

  if (percentage === 100) {
    resultMessage.textContent = "Excellent work! You know these false friends very well.";
  } else if (percentage >= 70) {
    resultMessage.textContent = "Good job! Review the explanations to improve even more.";
  } else {
    resultMessage.textContent = "Keep practising! Try again and pay attention to the context.";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  questionArea.hidden = false;
  resultArea.hidden = true;
  showQuestion();
}

checkButton.addEventListener("click", checkAnswer);
nextButton.addEventListener("click", goToNextQuestion);
restartButton.addEventListener("click", restartQuiz);

showQuestion();
