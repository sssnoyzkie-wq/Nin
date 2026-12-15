
const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },
    {
        question: "Which language is used to style a website?",
        answers: [
            "Python",
            "CSS",
            "Java",
            "SQL"
        ],
        correct: 1
    },
    {
        question: "Which language makes a website interactive?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },
    {
        question: "Which tag is used for the largest heading in HTML?",
        answers: [
            "<h6>",
            "<head>",
            "<p>",
            "<h1>"
        ],
        correct: 3
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        answers: [
            ".",
            "#",
            "*",
            "@"
        ],
        correct: 1
    }
];

const homeScreen = document.getElementById("home-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const restartBtn = document.getElementById("restart-btn");

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const questionNumber = document.getElementById("question-number");
const scoreElement = document.getElementById("score");
const feedback = document.getElementById("feedback");
const progressBar = document.getElementById("progress-bar");

let currentQuestionIndex = 0;
let score = 0;

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
restartBtn.addEventListener("click", startQuiz);

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;

    homeScreen.classList.add("hidden");
    resultScreen.classList.add("hidden");
    quizScreen.classList.remove("hidden");

    showQuestion();
}

function showQuestion() {
    resetState();

    const currentQuestion = questions[currentQuestionIndex];

    questionNumber.textContent =
        `Question ${currentQuestionIndex + 1} of ${questions.length}`;

    scoreElement.textContent = `Score: ${score}`;

    questionElement.textContent = currentQuestion.question;

    progressBar.style.width =
        `${(currentQuestionIndex / questions.length) * 100}%`;

    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer-btn");

        button.addEventListener("click", () => selectAnswer(index));

        answerButtons.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add("hidden");
    feedback.textContent = "";
    answerButtons.innerHTML = "";
}

function selectAnswer(selectedIndex) {
    const correctAnswer = questions[currentQuestionIndex].correct;
    const buttons = answerButtons.querySelectorAll("button");

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === correctAnswer) {
            button.classList.add("correct");
        }

        if (index === selectedIndex && index !== correctAnswer) {
            button.classList.add("wrong");
        }
    });

    if (selectedIndex === correctAnswer) {
        score++;
        feedback.textContent = "Correct! Great job!";
        feedback.style.color = "#080899";
    } else {
        feedback.textContent = "Incorrect! Try the next question.";
        feedback.style.color = "#dc2626";
    }

    scoreElement.textContent = `Score: ${score}`;
    progressBar.style.width =
        `${((currentQuestionIndex + 1) / questions.length) * 100}%`;

    nextBtn.classList.remove("hidden");

    if (currentQuestionIndex === questions.length - 1) {
        nextBtn.textContent = "See Results";
    } else {
        nextBtn.textContent = "Next Question";
    }
}

function nextQuestion() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizScreen.classList.add("hidden");
    resultScreen.classList.remove("hidden");

    document.getElementById("final-score").textContent =
        `Your Score: ${score} / ${questions.length}`;

    let message = "";

    if (score === questions.length) {
        message = "Excellent! You got a perfect score!";
    } else if (score >= 3) {
        message = "Good job! Keep learning!";
    } else {
        message = "Keep practicing! You can do it!";
    }

    document.getElementById("result-message").textContent = message;
}
