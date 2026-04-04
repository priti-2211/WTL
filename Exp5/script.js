const quizData = [
  { question: "What is HTML?", options: ["Programming Language","Markup Language","Database","OS"], answer: "Markup Language" },
  { question: "Which is used for styling?", options: ["HTML","CSS","Python","Java"], answer: "CSS" },
  { question: "Which language adds interactivity?", options: ["CSS","HTML","JavaScript","C++"], answer: "JavaScript" }
];

let currentQuestion = 0, score = 0, selectedAnswer = "";

function loadQuestion() {
  let q = quizData[currentQuestion];
  document.getElementById("question").innerText = (currentQuestion + 1) + ". " + q.question;
  let html = "";
  q.options.forEach(opt => {
    html += `<button onclick="selectAnswer(this,'${opt}')">${opt}</button>`;
  });
  document.getElementById("options").innerHTML = html;
  selectedAnswer = "";
}

function selectAnswer(btn, answer) {
  selectedAnswer = answer;
  document.querySelectorAll("#options button").forEach(b => b.classList.remove("selected"));
  btn.classList.add("selected");
}

function nextQuestion() {
  if (selectedAnswer === quizData[currentQuestion].answer) score++;
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    document.getElementById("options").innerHTML = "";
    document.getElementById("question").innerText = "";
    document.getElementById("nextBtn").style.display = "none";
    document.getElementById("result").innerText =
      "Your Score: " + score + "/" + quizData.length;
  }
}

loadQuestion();