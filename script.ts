interface Question {
    id: number;
    text: string;
    options: string[];
    correctAnswer: string;
}

type UserAnswers = Record<number, string>;

interface QuizResult {
    total: number;
    correct: number;
    incorrect: number;
}

const questions: Question[] = [
    {
        id: 1,
        text: "What is the capital of France?",
        options: ["Berlin", "Madrid", "Paris", "Rome"],
        correctAnswer: "Paris",
    },
    {
        id: 2,
        text: "What is 2 + 2?",
        options: ["3", "4", "5", "6"],
        correctAnswer: "4",
    },
    {
        id: 3,
        text: "What is the largest ocean on Earth?",
        options: ["Atlantic", "Indian", "Arctic", "Pacific"],
        correctAnswer: "Pacific",
    },
    {
        id: 4,
        text: "What is the chemical symbol for Potassium hydroxide?",
        options: ["KOH", "NaOH", "CaOH", "KCl"],
        correctAnswer: "KOH",
    },
    {
        id: 5,
        text: "What is the capital of Japan?",
        options: ["Seoul", "Beijing", "Tokyo", "Osaka"],
        correctAnswer: "Tokyo",
    },
];

let currentIndex: number = 0;
let userAnswers: UserAnswers = {};

const messageEl = document.getElementById("message") as HTMLParagraphElement | null;
const quizSection = document.getElementById("quiz-section") as HTMLDivElement | null;
const resultSection = document.getElementById("result-section") as HTMLDivElement | null;
const progressEl = document.getElementById("progress") as HTMLParagraphElement | null;
const questionTextEl = document.getElementById("question-text") as HTMLHeadingElement | null;
const optionsEl = document.getElementById("options") as HTMLDivElement | null;
const errorMsgEl = document.getElementById("error-msg") as HTMLParagraphElement | null;
const prevBtn = document.getElementById("prev-btn") as HTMLButtonElement | null;
const nextBtn = document.getElementById("next-btn") as HTMLButtonElement | null;
const submitBtn = document.getElementById("submit-btn") as HTMLButtonElement | null;
const restartBtn = document.getElementById("restart-btn") as HTMLButtonElement | null;
const scoreSummaryEl = document.getElementById("score-summary") as HTMLDivElement | null;
const reviewListEl = document.getElementById("review-list") as HTMLDivElement | null;

function selectAnswer(questionId: number, answer: string): void {
    userAnswers[questionId] = answer;
    if (errorMsgEl) errorMsgEl.textContent = "";
    renderQuestion();
}

function navigateQuestion(step: number): void {
    const nextIndex = currentIndex + step;
    if (nextIndex >= 0 && nextIndex < questions.length) {
        currentIndex = nextIndex;
        if (errorMsgEl) errorMsgEl.textContent = "";
        renderQuestion();
    }
}

function calculateResults(): QuizResult {
    let correct = 0;
    let incorrect = 0;

    for (const q of questions) {
        if (userAnswers[q.id] === q.correctAnswer) {
            correct += 1;
        } else {
            incorrect += 1;
        }
    }

    return {
        total: questions.length,
        correct,
        incorrect,
    };
}

function renderQuestion(): void {
    const currentQ = questions[currentIndex]!;
    if (!progressEl || !questionTextEl || !optionsEl || !prevBtn || !nextBtn) return;

    progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    questionTextEl.textContent = `${currentQ.id}. ${currentQ.text}`;

    optionsEl.innerHTML = "";
    const savedAnswer = userAnswers[currentQ.id];

    for (const opt of currentQ.options) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = opt;
        btn.className = savedAnswer === opt ? "option-btn selected" : "option-btn";
        btn.addEventListener("click", () => selectAnswer(currentQ.id, opt));
        optionsEl.appendChild(btn);
    }

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === questions.length - 1;
}

function submitQuiz(): void {
    const unansweredCount = questions.filter((q) => !userAnswers[q.id]).length;
    if (unansweredCount > 0) {
        if (errorMsgEl) {
            errorMsgEl.textContent = `Please answer all questions before submitting. (${unansweredCount} remaining)`;
        }
        return;
    }

    const result = calculateResults();
    if (!quizSection || !resultSection || !scoreSummaryEl || !reviewListEl || !messageEl) return;

    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");
    messageEl.textContent = "Quiz completed!";

    scoreSummaryEl.innerHTML = `
        <h3>Total Score: ${result.correct} / ${result.total}</h3>
        <p>Correct Answers: ${result.correct}</p>
        <p>Incorrect Answers: ${result.incorrect}</p>
    `;

    reviewListEl.innerHTML = "";
    for (const q of questions) {
        const userAns = userAnswers[q.id];
        const isCorrect = userAns === q.correctAnswer;

        const item = document.createElement("div");
        item.className = isCorrect ? "review-item correct" : "review-item incorrect";
        item.innerHTML = `
            <p><strong>${q.id}. ${q.text}</strong></p>
            <p>Your answer: ${userAns}</p>
            <p>Correct answer: ${q.correctAnswer}</p>
        `;
        reviewListEl.appendChild(item);
    }
}

function restartQuiz(): void {
    currentIndex = 0;
    userAnswers = {};
    if (errorMsgEl) errorMsgEl.textContent = "";
    if (messageEl) messageEl.textContent = "Welcome to the quiz!";
    if (quizSection) quizSection.classList.remove("hidden");
    if (resultSection) resultSection.classList.add("hidden");
    renderQuestion();
}

if (prevBtn) prevBtn.addEventListener("click", () => navigateQuestion(-1));
if (nextBtn) nextBtn.addEventListener("click", () => navigateQuestion(1));
if (submitBtn) submitBtn.addEventListener("click", submitQuiz);
if (restartBtn) restartBtn.addEventListener("click", restartQuiz);

renderQuestion();