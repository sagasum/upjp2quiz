const quizData = [
  {
    question: "1️⃣ Co to jest filament?",
    answers: [
      { label: "A", text: "Szpula z plastikową nicią do drukarki 3D 🧵", isCorrect: true },
      { label: "B", text: "Płynny atrament 3D" },
      { label: "C", text: "Część drukarki, która świeci się jak LED" }
    ],
    feedback: {
      correct: "✅ Poprawna odpowiedź! Filament to plastikowa żyłka, której używa drukarka 3D.",
      incorrect: "❌ Jeśli zaznaczyłeś B lub C: brawo, właśnie wymyśliłeś nową metodę druku z powietrza. NASA zadzwoni jutro. 🚀"
    }
  },
  {
    question: "2️⃣ Jak nazywa się najpopularniejsza metoda druku 3D dla hobbystów?",
    answers: [
      { label: "A", text: "FDM", isCorrect: true },
      { label: "B", text: "LSD" },
      { label: "C", text: "HDMI" }
    ],
    feedback: {
      correct: "✅ Tak jest, FDM króluje w drukarkach domowych!",
      incorrect: "❌ B – to zdecydowanie inne doświadczenie, a C to kabel do telewizora, nie drukarki, geniuszu. 📺"
    }
  },
  {
    question: "3️⃣ Co robi extruder?",
    answers: [
      { label: "A", text: "Podaje filament do dyszy", isCorrect: true },
      { label: "B", text: "Wydmuchuje powietrze" },
      { label: "C", text: "Mierzy temperaturę w pokoju" }
    ],
    feedback: {
      correct: "✅ Dokładnie, extruder podaje filament i trzyma cały druk w ryzach.",
      incorrect: "❌ B lub C? To nie klimatyzator, tylko serce drukarki! 💓"
    }
  },
  {
    question: "4️⃣ PLA to…",
    answers: [
      { label: "A", text: "Rodzaj filamentu biodegradowalnego 🌿", isCorrect: true },
      { label: "B", text: "Program do projektowania" },
      { label: "C", text: "Jednostka ciśnienia" }
    ],
    feedback: {
      correct: "✅ PLA jest przyjazne środowisku i łatwe w druku.",
      incorrect: "❌ B lub C – jakbyś miał 3D w nazwie, może by przeszło, ale nie tym razem. 😎"
    }
  },
  {
    question: "5️⃣ Co najczęściej trzeba zrobić po wydruku 3D?",
    answers: [
      { label: "A", text: "Usunąć podpory", isCorrect: true },
      { label: "B", text: "Pomodlić się, żeby coś wyszło" },
      { label: "C", text: "Wyrzucić wydruk, bo się nie udało" }
    ],
    feedback: {
      correct: "✅ Prawidłowo, podpory to klasyk postprocessingu.",
      incorrect: "❌ B – często prawda, ale nie technicznie poprawna. C – pesymizm nie jest metodą druku! 😅"
    }
  },
  {
    question: "6️⃣ Który materiał jest bardziej elastyczny?",
    answers: [
      { label: "A", text: "TPU", isCorrect: true },
      { label: "B", text: "PLA" },
      { label: "C", text: "Guma do żucia" }
    ],
    feedback: {
      correct: "✅ TPU to gumowy ninja wśród filamentów.",
      incorrect: "❌ B – tylko jeśli wydrukujesz sprężynę. C – też się rozciąga, ale nie w drukarce! 🍬"
    }
  },
  {
    question: "7️⃣ Co oznacza skrót 3D w „druk 3D”?",
    answers: [
      { label: "A", text: "Trzy wymiary", isCorrect: true },
      { label: "B", text: "Trzy drukarki" },
      { label: "C", text: "Trzy dni drukowania" }
    ],
    feedback: {
      correct: "✅ Tak, druk 3D tworzy obiekty w trzech wymiarach.",
      incorrect: "❌ B i C – brzmią jak życie studenta z projektami na zaliczenie. 😂"
    }
  },
  {
    question: "8️⃣ Jaką temperaturę ma zazwyczaj dysza drukarki podczas druku PLA?",
    answers: [
      { label: "A", text: "190–210°C", isCorrect: true },
      { label: "B", text: "60°C" },
      { label: "C", text: "500°C" }
    ],
    feedback: {
      correct: "✅ 190–210°C to złoty standard dla PLA.",
      incorrect: "❌ B – to temperatura stołu, nie dyszy. C – nie robisz pizzy, spokojnie. 🍕"
    }
  },
  {
    question: "9️⃣ Co oznacza „warstwa” w kontekście druku 3D?",
    answers: [
      { label: "A", text: "Cienka część modelu drukowana jedna po drugiej", isCorrect: true },
      { label: "B", text: "Powłoka farby" },
      { label: "C", text: "Nowy sezon serialu" }
    ],
    feedback: {
      correct: "✅ Dokładnie, warstwy budują model krok po kroku.",
      incorrect: "❌ B i C – nie jesteś na Netflixie, tylko przy drukarce! 📺"
    }
  },
  {
    question: "🔟 Jak nazywa się program do przygotowania modelu do druku (cięcia na warstwy)?",
    answers: [
      { label: "A", text: "Slicer", isCorrect: true },
      { label: "B", text: "Blender" },
      { label: "C", text: "Photoshop" }
    ],
    feedback: {
      correct: "✅ Slicer tnie Twoje modele jak szef kuchni.",
      incorrect: "❌ B – to do modelowania. C – no błagam, nie drukujesz selfie w 3D. 🤳"
    }
  },
  {
    question: "1️⃣1️⃣ Co to jest raft?",
    answers: [
      { label: "A", text: "Warstwa pomocnicza pod wydruk", isCorrect: true },
      { label: "B", text: "Nowy typ jachtu" },
      { label: "C", text: "Marka filamentów" }
    ],
    feedback: {
      correct: "✅ Raft pomaga, gdy potrzebujesz lepszej przyczepności.",
      incorrect: "❌ B – nie płyniesz, drukujesz! 🛶"
    }
  },
  {
    question: "1️⃣2️⃣ Jakie urządzenie trzeba mieć, żeby zeskanować obiekt 3D?",
    answers: [
      { label: "A", text: "Skaner 3D", isCorrect: true },
      { label: "B", text: "Drukarkę laserową" },
      { label: "C", text: "Kalkulator naukowy" }
    ],
    feedback: {
      correct: "✅ Skaner 3D to obowiązkowy gadżet w tym zadaniu.",
      incorrect: "❌ B i C – fajnie, że próbujesz, ale to nie magia, tylko technologia. ⚡"
    }
  },
  {
    question: "1️⃣3️⃣ Jakiego koloru filament jest najczęściej używany?",
    answers: [
      { label: "A", text: "Czarny lub biały", isCorrect: true },
      { label: "B", text: "Różowy neonowy" },
      { label: "C", text: "Przezroczysty" }
    ],
    feedback: {
      correct: "✅ Klasyka zawsze działa: czarny i biały rządzą.",
      incorrect: "❌ B – chyba tylko jak drukujesz dla Barbie. C – nie, to nie szkło. 💅"
    }
  },
  {
    question: "1️⃣4️⃣ Co robi podgrzewany stół?",
    answers: [
      { label: "A", text: "Pomaga w przyczepności wydruku", isCorrect: true },
      { label: "B", text: "Ogrzewa użytkownika" },
      { label: "C", text: "Gotuje kawę" }
    ],
    feedback: {
      correct: "✅ Dzięki niemu wydruki nie odklejają się w połowie roboty.",
      incorrect: "❌ B i C – studencki wynalazek marzeń, ale niestety nie ten typ stołu. ☕"
    }
  },
  {
    question: "1️⃣5️⃣ Co to jest G-code?",
    answers: [
      { label: "A", text: "Instrukcje ruchu dla drukarki", isCorrect: true },
      { label: "B", text: "Kod do Wi-Fi w pracowni" },
      { label: "C", text: "Nowy język programowania z „GTA”" }
    ],
    feedback: {
      correct: "✅ G-code mówi drukarce, co ma robić krok po kroku.",
      incorrect: "❌ B i C – Wi-Fi nie drukuje, a GTA nie ma drukarki. 🎮"
    }
  },
  {
    question: "1️⃣6️⃣ Co się stanie, gdy zabraknie filamentu w trakcie druku?",
    answers: [
      { label: "A", text: "Druk się zatrzyma", isCorrect: true },
      { label: "B", text: "Wydruk się cudownie dokończy" },
      { label: "C", text: "Z drukarki poleci konfetti" }
    ],
    feedback: {
      correct: "✅ Filament się skończył, więc koniec występu.",
      incorrect: "❌ B – może w bajce. C – byłoby pięknie, ale nie tym razem. 🎉"
    }
  },
  {
    question: "1️⃣7️⃣ Co możesz zrobić z nieudanym wydrukiem?",
    answers: [
      { label: "A", text: "Przetopić i użyć ponownie", isCorrect: true },
      { label: "B", text: "Wyrzucić na dach akademika" },
      { label: "C", text: "Zjeść" }
    ],
    feedback: {
      correct: "✅ Recykling wygrywa – rób nowy filament!",
      incorrect: "❌ B – nie rób tego. C – PLA nie jest dietetyczne. 🤢"
    }
  },
  {
    question: "1️⃣8️⃣ Który program służy do projektowania modeli 3D?",
    answers: [
      { label: "A", text: "Tinkercad", isCorrect: true },
      { label: "B", text: "Excel" },
      { label: "C", text: "Paint" }
    ],
    feedback: {
      correct: "✅ Tinkercad pozwala tworzyć modele jak z klocków.",
      incorrect: "❌ B i C – tak, zrobisz tam tabelkę lub bazgroła, ale nie model 3D. 📊"
    }
  },
  {
    question: "1️⃣9️⃣ Co oznacza „kalibracja stołu”?",
    answers: [
      { label: "A", text: "Wyrównanie powierzchni, żeby druk był równy", isCorrect: true },
      { label: "B", text: "Zmiana koloru stołu" },
      { label: "C", text: "Sprawdzenie poziomu kawy" }
    ],
    feedback: {
      correct: "✅ Bez kalibracji nawet najlepszy model się nie przyklei.",
      incorrect: "❌ B i C – drukarka nie dba o estetykę ani o twój kofeinowy poziom. ☕"
    }
  },
  {
    question: "2️⃣0️⃣ Po co ktoś drukuje 3D?",
    answers: [
      { label: "A", text: "By tworzyć przedmioty, prototypy i gadżety", isCorrect: true },
      { label: "B", text: "Bo nie ma co robić" },
      { label: "C", text: "Bo to wygląda mądrze" }
    ],
    feedback: {
      correct: "✅ Tak jest! Kreatywne projekty to sens druku 3D.",
      incorrect: "❌ B i C – może i trochę prawda, ale jednak nie o to chodzi. 😅"
    }
  }
];

const questionText = document.getElementById("question-text");
const answersContainer = document.getElementById("answers");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");
const progressCount = document.getElementById("progress-count");
const progressTotal = document.getElementById("progress-total");
const scoreElement = document.getElementById("score");
const scoreTotalElement = document.getElementById("score-total");
const resultOverlay = document.getElementById("result-overlay");
const resultMessage = document.getElementById("result-message");
const answerTemplate = document.getElementById("answer-template");
const resultCard = resultOverlay.querySelector(".quiz__overlay-card");

let currentIndex = 0;
let score = 0;

progressTotal.textContent = quizData.length;
scoreTotalElement.textContent = quizData.length;

const tiers = [
  { min: 16, message: "Masz skilla większego niż dysza 0.4 – drukarka jest w dobrych rękach!" },
  { min: 11, message: "Dobrze Ci idzie! Jeszcze trochę i filament będzie się nawijał sam." },
  { min: 6, message: "Jest potencjał, ale przyda się kilka kalibracji i więcej testowych wydruków." },
  { min: 0, message: "Spokojnie, każdy kiedyś zaczynał. Czas na crash course z druku 3D!" }
];

function renderQuestion() {
  const currentQuestion = quizData[currentIndex];
  questionText.classList.remove("quiz__question--active");
  questionText.textContent = currentQuestion.question;
  progressCount.textContent = currentIndex + 1;
  feedback.textContent = "";
  feedback.classList.remove("quiz__feedback--visible");
  nextBtn.disabled = true;
  nextBtn.textContent =
    currentIndex === quizData.length - 1 ? "Zobacz wynik" : "Następne pytanie";

  answersContainer.innerHTML = "";
  answersContainer.classList.remove("quiz__answers--active");
  currentQuestion.answers.forEach((answer, index) => {
    const button = answerTemplate.content.firstElementChild.cloneNode(true);
    button.textContent = `${answer.label}) ${answer.text}`;
    button.dataset.correct = answer.isCorrect ? "true" : "false";
    button.style.animationDelay = `${index * 0.05}s`;
    button.addEventListener("click", () => handleAnswer(button, answer.isCorrect));
    answersContainer.appendChild(button);
  });
  window.requestAnimationFrame(() => {
    questionText.classList.add("quiz__question--active");
    answersContainer.classList.add("quiz__answers--active");
  });
}

function handleAnswer(button, isCorrect) {
  answersContainer.classList.remove("quiz__answers--active");
  const currentQuestion = quizData[currentIndex];
  const buttons = answersContainer.querySelectorAll(".quiz__answer-btn");

  buttons.forEach((btn) => {
    btn.disabled = true;
    const correct = btn.dataset.correct === "true";
    if (correct) {
      btn.classList.add("quiz__answer-btn--correct");
    }
  });

  if (isCorrect) {
    button.classList.add("quiz__answer-btn--correct");
    feedback.textContent = currentQuestion.feedback.correct;
    score += 1;
    scoreElement.textContent = score;
  } else {
    button.classList.add("quiz__answer-btn--incorrect");
    feedback.textContent = currentQuestion.feedback.incorrect;
  }
  feedback.classList.remove("quiz__feedback--visible");
  window.requestAnimationFrame(() => {
    feedback.classList.add("quiz__feedback--visible");
  });

  nextBtn.disabled = false;
}

function showResults() {
  resultOverlay.hidden = false;
  resultCard.classList.remove("quiz__overlay-card--active");
  document.body.classList.add("overlay-visible");
  const tier = tiers.find((item) => score >= item.min);
  resultMessage.textContent = `${tier.message} Twój wynik: ${score}/${quizData.length}.`;
  window.requestAnimationFrame(() => {
    resultCard.classList.add("quiz__overlay-card--active");
  });
}

function handleNextQuestion() {
  currentIndex += 1;
  if (currentIndex >= quizData.length) {
    showResults();
    return;
  }
  renderQuestion();
}

function restartQuiz() {
  currentIndex = 0;
  score = 0;
  scoreElement.textContent = "0";
  resultOverlay.hidden = true;
  document.body.classList.remove("overlay-visible");
  resultCard.classList.remove("quiz__overlay-card--active");
  renderQuestion();
}

nextBtn.addEventListener("click", handleNextQuestion);
restartBtn.addEventListener("click", restartQuiz);

renderQuestion();
