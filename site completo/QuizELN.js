
const questions = [
    {
        question: "O que significa a sigla ELN?",
        answers: [
            "Electronic Laboratory Notebook",
            "Electronic Laboratory Network",
            "Experimental Laboratory Number",
            "Equipment Laboratory Notes"
        ],
        correct: 0,
        explanation:
            "ELN significa Electronic Laboratory Notebook, ou Caderno Eletrônico de Laboratório. Ele é utilizado para registrar, organizar e documentar atividades e experimentos laboratoriais."
    },

    {
        question: "Qual é a principal finalidade de um ELN?",
        answers: [
            "Controlar exclusivamente o estoque de reagentes",
            "Registrar, organizar e documentar atividades experimentais",
            "Substituir todos os equipamentos do laboratório",
            "Realizar automaticamente todas as análises laboratoriais"
        ],
        correct: 1,
        explanation:
            "O ELN permite registrar e organizar experimentos, procedimentos, observações, dados e resultados, facilitando o acesso às informações."
    },

    {
        question: "Durante um experimento, um pesquisador precisa registrar uma observação feita ao longo da análise. Onde esse registro pode ser realizado?",
        answers: [
            "Somente em uma planilha financeira",
            "Em um sistema de controle de estoque",
            "No ELN, junto aos registros do experimento",
            "Apenas em um documento impresso"
        ],
        correct: 2,
        explanation:
            "O ELN permite documentar observações e informações relacionadas aos experimentos, mantendo os registros organizados e associados às atividades realizadas."
    },

    {
        question: "Por que é importante registrar os resultados e as etapas de um experimento no ELN?",
        answers: [
            "Para evitar que outros profissionais tenham acesso aos dados",
            "Para eliminar a necessidade de realizar novos experimentos",
            "Para armazenar somente os resultados finais",
            "Para manter um histórico organizado e facilitar a consulta das informações"
        ],
        correct: 3,
        explanation:
            "O registro das etapas, observações e resultados ajuda a preservar o histórico do experimento, permitindo consultas futuras e melhor compreensão do trabalho realizado."
    },

    {
        question: "O que a rastreabilidade dos registros em um ELN permite?",
        answers: [
            "Acompanhar o histórico das informações e alterações relacionadas aos registros",
            "Apagar automaticamente todos os experimentos antigos",
            "Modificar resultados sem manter registros",
            "Evitar a documentação dos procedimentos"
        ],
        correct: 0,
        explanation:
            "A rastreabilidade permite acompanhar o histórico dos registros e, dependendo do sistema e das configurações, verificar informações relacionadas às alterações e atividades realizadas."
    },

    {
        question: "Qual é a diferença entre LIMS e ELN?",
        answers: [
            "O ELN controla exclusivamente amostras e o LIMS registra experimentos",
            "Os dois sistemas possuem exatamente a mesma finalidade",
            "O LIMS ajuda a gerenciar amostras e processos laboratoriais, enquanto o ELN documenta experimentos, procedimentos e observações",
            "O LIMS é utilizado somente para escrever relatórios e o ELN para controlar equipamentos"
        ],
        correct: 2,
        explanation:
            "O LIMS é voltado ao gerenciamento de amostras, processos, análises e resultados laboratoriais. O ELN é voltado à documentação de experimentos, procedimentos, observações e informações científicas. Os dois sistemas podem trabalhar de forma complementar."
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionElement = document.getElementById("quiz-question");
const answersElement = document.getElementById("quiz-answers");
const feedbackElement = document.getElementById("quiz-feedback");
const counterElement = document.getElementById("quiz-counter");
const scoreElement = document.getElementById("quiz-score");
const progressElement = document.getElementById("quiz-progress-fill");
const nextButton = document.getElementById("quiz-next");
const questionArea = document.getElementById("quiz-question-area");
const bottomElement = document.getElementById("quiz-bottom");

function loadQuestion() {
    answered = false;

    const question = questions[currentQuestion];

    counterElement.textContent =
        `Pergunta ${currentQuestion + 1} de ${questions.length}`;

    scoreElement.textContent = `Acertos: ${score}`;

    progressElement.style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    questionElement.textContent = question.question;

    answersElement.innerHTML = "";
    feedbackElement.innerHTML = "";

    nextButton.disabled = true;

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.className = "quiz-answer";
        button.type = "button";

        button.innerHTML = `
            <span class="quiz-letter">${String.fromCharCode(65 + index)}</span>
            <span class="quiz-answer-text"></span>
        `;

        button.querySelector(".quiz-answer-text").textContent = answer;

        button.addEventListener("click", () => selectAnswer(index));

        answersElement.appendChild(button);
    });

    questionArea.style.animation = "none";
    questionArea.offsetHeight;
    questionArea.style.animation = "quizFade 0.4s ease";
}

function selectAnswer(selectedIndex) {
    if (answered) return;

    answered = true;

    const question = questions[currentQuestion];
    const buttons = answersElement.querySelectorAll(".quiz-answer");

    const isCorrect = selectedIndex === question.correct;

    if (isCorrect) {
        score++;
    }

    buttons.forEach((button, index) => {
        button.disabled = true;

        if (index === question.correct) {
            button.classList.add("correct");

            button.insertAdjacentHTML(
                "beforeend",
                '<span class="quiz-mark">✓</span>'
            );
        }

        if (index === selectedIndex && !isCorrect) {
            button.classList.add("wrong");

            button.insertAdjacentHTML(
                "beforeend",
                '<span class="quiz-mark">✕</span>'
            );
        }
    });

    scoreElement.textContent = `Acertos: ${score}`;

    feedbackElement.innerHTML = `
        <div class="quiz-feedback ${isCorrect ? "" : "incorrect"}">
            <strong>${isCorrect ? "Muito bem! Resposta correta." : "Não foi dessa vez!"}</strong>
            <p>${question.explanation}</p>
        </div>
    `;

    nextButton.disabled = false;

    nextButton.textContent =
        currentQuestion === questions.length - 1
            ? "Ver resultado"
            : "Próxima pergunta";
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    progressElement.style.width = "100%";

    counterElement.textContent = "Quiz concluído!";
    scoreElement.textContent = `Acertos: ${score}`;

    questionArea.innerHTML = `
        <div class="quiz-result">
            <h2>Você concluiu o Quiz ELN!</h2>

            <p>
                Agora é hora de revisar o que você aprendeu sobre
                o Caderno Eletrônico de Laboratório.
            </p>

            <div class="quiz-result-score">
                ${score} / ${questions.length}
            </div>

            <p>${getResultMessage()}</p>

            <button class="quiz-restart" id="quiz-restart">
                Refazer quiz
            </button>
        </div>
    `;

    bottomElement.style.display = "none";

    document.getElementById("quiz-restart").addEventListener("click", restartQuiz);
}

function getResultMessage() {
    if (score === 6) {
        return "Excelente! Você demonstrou que compreendeu muito bem os conceitos básicos do ELN.";
    }

    if (score >= 4) {
        return "Muito bom! Você já conhece vários conceitos importantes sobre ELN. Continue praticando!";
    }

    if (score >= 2) {
        return "Você está no caminho! Aproveite para revisar os conteúdos e fortalecer seus conhecimentos.";
    }

    return "Não desanime! Revise os conteúdos sobre ELN e tente novamente. Aprender é um processo!";
}

function restartQuiz() {
    currentQuestion = 0;
    score = 0;
    answered = false;

    bottomElement.style.display = "flex";

    nextButton.textContent = "Próxima pergunta";

    loadQuestion();
}

nextButton.addEventListener("click", nextQuestion);

/* Atalhos do teclado: teclas 1, 2, 3 e 4 */

document.addEventListener("keydown", (event) => {
    if (answered || currentQuestion >= questions.length) return;

    const key = Number(event.key);

    if (key >= 1 && key <= 4) {
        const buttons = answersElement.querySelectorAll(".quiz-answer");

        if (buttons[key - 1]) {
            buttons[key - 1].click();
        }
    }
});

/* Inicialização */

loadQuestion();
