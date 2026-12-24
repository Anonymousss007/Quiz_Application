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

function validateQuestions(): boolean {
    if (questions.length === 0) return false;

    const seenIds = new Set<number>();

    for (const q of questions) {
        if (!q.text.trim() || q.options.length === 0 || !q.options.includes(q.correctAnswer) || seenIds.has(q.id)) {
            console.error(`Invalid question data for question ID: ${q.id}`);
            return false;
        }

        seenIds.add(q.id);
    }

    return true;
}

function validateElements(): boolean {
    const elements = [
        { id: "message", element: messageEl },
        { id: "quiz-section", element: quizSection },
        { id: "result-section", element: resultSection },
        { id: "progress", element: progressEl },
        { id: "question-text", element: questionTextEl },
        { id: "options", element: optionsEl },
        { id: "error-msg", element: errorMsgEl },
        { id: "prev-btn", element: prevBtn },
        { id: "next-btn", element: nextBtn },
        { id: "submit-btn", element: submitBtn },
        { id: "restart-btn", element: restartBtn },
        { id: "score-summary", element: scoreSummaryEl },
        { id: "review-list", element: reviewListEl },
    ];

    const missing = elements.filter((item) => !item.element).map((item) => item.id);

    if (missing.length > 0) {
        console.error(`Missing HTML elements: ${missing.join(", ")}`);
        return false;
    }

    return true;
}

function renderOptions(question: Question): void {
    if (!optionsEl) return;

    optionsEl.textContent = "";
    const savedAnswer = userAnswers[question.id];

    for (const opt of question.options) {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = opt;
        btn.className = savedAnswer === opt ? "option-btn selected" : "option-btn";
        btn.addEventListener("click", () => selectAnswer(question.id, opt));
        optionsEl.appendChild(btn);
    }
}

function renderQuestion(): void {
    const currentQ = questions[currentIndex];

    if (!currentQ) {
        console.error("Current question does not exist.");
        return;
    }

    if (!progressEl || !questionTextEl || !prevBtn || !nextBtn) return;

    progressEl.textContent = `Question ${currentIndex + 1} of ${questions.length}`;
    questionTextEl.textContent = `${currentQ.id}. ${currentQ.text}`;

    renderOptions(currentQ);

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === questions.length - 1;
}

function selectAnswer(questionId: number, answer: string): void {
    userAnswers[questionId] = answer;

    if (errorMsgEl) errorMsgEl.textContent = "";

    const currentQ = questions[currentIndex];
    if (currentQ) renderOptions(currentQ);
}

function navigateQuestion(step: number): void {
    const nextIndex = currentIndex + step;

    if (nextIndex >= 0 && nextIndex < questions.length) {
        currentIndex = nextIndex;
        if (errorMsgEl) errorMsgEl.textContent = "";
        renderQuestion();
    }
}

function calculateResults(questionsToCheck: Question[], answers: UserAnswers): QuizResult {
    let correct = 0;
    let incorrect = 0;

    for (const q of questionsToCheck) {
        if (answers[q.id] === q.correctAnswer) {
            correct++;
        } else {
            incorrect++;
        }
    }

    return { total: questionsToCheck.length, correct, incorrect };
}

function renderScoreSummary(result: QuizResult): void {
    if (!scoreSummaryEl) return;

    scoreSummaryEl.textContent = "";

    const heading = document.createElement("h3");
    heading.textContent = `Total Score: ${result.correct} / ${result.total}`;

    const correctText = document.createElement("p");
    correctText.textContent = `Correct Answers: ${result.correct}`;

    const incorrectText = document.createElement("p");
    incorrectText.textContent = `Incorrect Answers: ${result.incorrect}`;

    scoreSummaryEl.append(heading, correctText, incorrectText);
}

function renderReviewList(): void {
    if (!reviewListEl) return;

    reviewListEl.textContent = "";

    for (const q of questions) {
        const userAns = userAnswers[q.id] ?? "Not answered";
        const isCorrect = userAns === q.correctAnswer;

        const item = document.createElement("div");
        item.className = isCorrect ? "review-item correct" : "review-item incorrect";

        const questionText = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = `${q.id}. ${q.text}`;
        questionText.appendChild(strong);

        const userAnswer = document.createElement("p");
        userAnswer.textContent = `Your answer: ${userAns}`;

        const correctAnswer = document.createElement("p");
        correctAnswer.textContent = `Correct answer: ${q.correctAnswer}`;

        item.append(questionText, userAnswer, correctAnswer);
        reviewListEl.appendChild(item);
    }
}

function submitQuiz(): void {
    const unansweredCount = questions.filter((q) => userAnswers[q.id] === undefined).length;

    if (unansweredCount > 0) {
        if (errorMsgEl) {
            errorMsgEl.textContent = `Please answer all questions before submitting. (${unansweredCount} remaining)`;
        }
        return;
    }

    if (!quizSection || !resultSection || !messageEl || !scoreSummaryEl || !reviewListEl) return;

    const result = calculateResults(questions, userAnswers);

    quizSection.classList.add("hidden");
    resultSection.classList.remove("hidden");
    messageEl.textContent = "Quiz completed!";

    renderScoreSummary(result);
    renderReviewList();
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

function initializeQuiz(): void {
    if (!validateQuestions() || !validateElements()) return;

    prevBtn?.addEventListener("click", () => navigateQuestion(-1));
    nextBtn?.addEventListener("click", () => navigateQuestion(1));
    submitBtn?.addEventListener("click", submitQuiz);
    restartBtn?.addEventListener("click", restartQuiz);

    renderQuestion();
}

initializeQuiz();