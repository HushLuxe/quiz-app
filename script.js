const QUESTIONS = [
  { question: "What is the capital of Nigeria?", options: ["Lagos", "Abuja", "Kano", "Ibadan"], answer: 1 },
  { question: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], answer: 2 },
  { question: "What does HTML stand for?", options: ["HyperText Markup Language", "HighText Machine Language", "Hyperlink Text Mode Language", "Home Tool Markup Language"], answer: 0 },
  { question: "How many sides does a hexagon have?", options: ["5", "6", "7", "8"], answer: 1 },
  { question: "Which gas do plants absorb from the air?", options: ["Oxygen", "Nitrogen", "Carbon dioxide", "Hydrogen"], answer: 2 },
  { question: "What is 15% of 200?", options: ["20", "25", "30", "35"], answer: 2 },
  { question: "Who wrote the play 'Romeo and Juliet'?", options: ["Charles Dickens", "William Shakespeare", "Jane Austen", "Mark Twain"], answer: 1 },
  { question: "Which ocean is the largest?", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3 },
  { question: "In computing, what does 'CPU' stand for?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Utility"], answer: 0 },
  { question: "What is the chemical symbol for gold?", options: ["Gd", "Go", "Au", "Ag"], answer: 2 },
  { question: "Which country is home to the kangaroo?", options: ["India", "Australia", "Brazil", "Kenya"], answer: 1 },
  { question: "How many minutes are in 2.5 hours?", options: ["120", "140", "150", "180"], answer: 2 },
  { question: "Which organ pumps blood around the body?", options: ["Liver", "Brain", "Heart", "Lung"], answer: 2 },
  { question: "What is the largest mammal in the world?", options: ["African elephant", "Blue whale", "Giraffe", "Hippopotamus"], answer: 1 },
  { question: "Which language is mainly spoken in Brazil?", options: ["Spanish", "Portuguese", "French", "Italian"], answer: 1 },
  { question: "What is the square root of 144?", options: ["11", "12", "13", "14"], answer: 1 },
  { question: "Which instrument measures temperature?", options: ["Barometer", "Thermometer", "Altimeter", "Speedometer"], answer: 1 },
  { question: "How many continents are there on Earth?", options: ["5", "6", "7", "8"], answer: 2 },
  { question: "Which metal is liquid at room temperature?", options: ["Iron", "Mercury", "Copper", "Aluminium"], answer: 1 },
  { question: "What year did humans first land on the Moon?", options: ["1959", "1965", "1969", "1975"], answer: 2 },
  { question: "Which is the smallest prime number?", options: ["0", "1", "2", "3"], answer: 2 },
  { question: "What do bees produce?", options: ["Milk", "Silk", "Honey", "Wax only"], answer: 2 },
  { question: "Which river is generally considered the longest in the world?", options: ["Amazon", "Nile", "Yangtze", "Mississippi"], answer: 1 },
  { question: "In which sport would you perform a slam dunk?", options: ["Football", "Tennis", "Basketball", "Golf"], answer: 2 },
];

const TIME_PER_QUESTION = 15;
const QUESTIONS_PER_GAME = 10;

// The questions for the current game: a random selection, in random order,
// with each question's options shuffled too — so no two games feel the same.
let gameQuestions = [];

function shuffle(array) {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildGameQuestions() {
  return shuffle(QUESTIONS)
    .slice(0, QUESTIONS_PER_GAME)
    .map((q) => {
      const correctText = q.options[q.answer];
      const options = shuffle(q.options);
      return { question: q.question, options, answer: options.indexOf(correctText) };
    });
}

let current = 0;
let score = 0;
let timerId = null;
let timeLeft = TIME_PER_QUESTION;
let answered = false;

const $ = (id) => document.getElementById(id);

function show(screenId) {
  ["start-screen", "quiz-screen", "result-screen"].forEach((id) => {
    $(id).hidden = id !== screenId;
  });
}

function startQuiz() {
  current = 0;
  score = 0;
  gameQuestions = buildGameQuestions();
  show("quiz-screen");
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = gameQuestions[current];
  $("progress-text").textContent = `Question ${current + 1} of ${gameQuestions.length}`;
  $("score-text").textContent = `Score: ${score}`;
  $("progress-fill").style.width = `${(current / gameQuestions.length) * 100}%`;
  $("question").textContent = q.question;
  $("feedback").textContent = "";
  $("next-btn").hidden = true;
  $("next-btn").textContent = current === gameQuestions.length - 1 ? "See Results" : "Next";

  const optionsEl = $("options");
  optionsEl.innerHTML = "";
  q.options.forEach((option, index) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.textContent = option;
    btn.addEventListener("click", () => selectAnswer(index));
    optionsEl.appendChild(btn);
  });

  startTimer();
}

function startTimer() {
  clearInterval(timerId);
  timeLeft = TIME_PER_QUESTION;
  $("timer").textContent = `⏱ ${timeLeft}s`;
  timerId = setInterval(() => {
    timeLeft -= 1;
    $("timer").textContent = `⏱ ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timerId);
      if (!answered) selectAnswer(-1); // time out = no answer
    }
  }, 1000);
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;
  clearInterval(timerId);

  const q = gameQuestions[current];
  const buttons = document.querySelectorAll(".option");
  buttons.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.answer) btn.classList.add("correct");
    else if (i === index) btn.classList.add("wrong");
  });

  if (index === q.answer) {
    score += 1;
    $("feedback").textContent = "✅ Correct!";
  } else if (index === -1) {
    $("feedback").textContent = `⏰ Time's up! The answer was: ${q.options[q.answer]}`;
  } else {
    $("feedback").textContent = `❌ Wrong. The answer was: ${q.options[q.answer]}`;
  }

  $("score-text").textContent = `Score: ${score}`;
  $("next-btn").hidden = false;
}

function nextQuestion() {
  current += 1;
  if (current < gameQuestions.length) {
    renderQuestion();
  } else {
    showResults();
  }
}

function showResults() {
  show("result-screen");
  $("result-text").textContent = `You scored ${score} out of ${gameQuestions.length}`;
  const pct = (score / gameQuestions.length) * 100;
  $("result-message").textContent =
    pct === 100 ? "🏆 Perfect score. Genius!" :
    pct >= 70 ? "🎉 Great job!" :
    pct >= 40 ? "👍 Not bad — try again to beat it." :
    "💪 Keep practising, you'll get there.";
}

$("start-btn").addEventListener("click", startQuiz);
$("next-btn").addEventListener("click", nextQuestion);
$("restart-btn").addEventListener("click", startQuiz);
