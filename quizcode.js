// Questions for the quiz
const questions = [
  {
    question: "What is the capital of India?",
    options: ["New Delhi", "Mumbai", "Bangalore", "Haryana"],
    answer: "New Delhi"
  },
  {
    question: "Which Company is known for their Graphics Cards?",
    options: ["Asus", "Nvidia", "Intel", "AMD"],
    answer: "Nvidia"
  },
  {
    question: "What is the full-form of HTML?",
    options: ["Hyper Text Marketing Language", "Hyper Text Markup Language", "Hyper Trainer Marking Language", "High Text Machine Language"],
    answer: "Hyper Text Markup Language"
  },
  {
    question: "In networking, what does IP stand for?",
    options: ["Internet Protocol","Internal Program","Information Process","Internet Process"],
    answer: "Internet Protocol"
  },
  {
    question: "In object-oriented programming, encapsulation refers to:",
    options: ["Hiding data and bundling it with methods","Creating multiple classes from one class","Overloading functions","Running multiple programs simultaneously"],
    answer: "Hiding data and bundling it with methods"
  }
];
questions.sort(() => Math.random() - 0.5);//Randomizing the questions.
let currentQuestion = 0;
let score = 0;

let quizTime = 60;      // whole quiz timer
let questionTime = 20;  // timer per question

let quizTimer = setInterval(() => {
  quizTime--;

  document.getElementById("quizTimer").innerText = quizTime;

  if (quizTime <= 0) {
    clearInterval(quizTimer);
    showResult();
  }
}, 1000);

let questionTimer;

function startQuestionTimer() {

  questionTime = 20;

  questionTimer = setInterval(() => {

    questionTime--;

    document.getElementById("questionTimer").innerText = questionTime;

    if (questionTime <= 0) {
      clearInterval(questionTimer);
      nextQuestion();
    }

  }, 1000);

}

function showQuestion() {

  let q = questions[currentQuestion];

  document.getElementById("question").innerText = q.question;

  let optionsHTML = "";

  q.options.forEach(option => {
    optionsHTML += `<button onclick="selectAnswer('${option}')">${option}</button>`;
  });

  document.getElementById("options").innerHTML = optionsHTML;

  startQuestionTimer();
}

function selectAnswer(option) {

  clearInterval(questionTimer);

  if (option === questions[currentQuestion].answer) {
    score++;
  }

  nextQuestion();// we go to the next question after selecting the answer.
}

function nextQuestion() {

  currentQuestion++;

  if (currentQuestion < questions.length){
        showQuestion();// questions are not over so show the next one.
    }
  else{
        showResult();//questions are over.
    }

}

function showResult() {

  clearInterval(quizTimer);

  document.body.innerHTML = `
  <div class = "result">
    <h2 style="color: aliceblue;">Quiz Finished!!</h2>
    <p style="color: aliceblue;">Your Score: ${score} / ${questions.length}</p>
  </div>
  `;

}

showQuestion();