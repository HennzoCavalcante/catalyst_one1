

const questions = [
    {
        q: "O que significa a sigla LIMS?",
        a: [
            "Laboratory Information Management System",
            "Laboratory Instrument Monitoring Service",
            "Logistic Inventory Management Software",
            "Library of Integrated Measurement Standards"
        ],
        correct: 0,
        explain: "LIMS é o Sistema de Gerenciamento de Informações de Laboratório (Laboratory Information Management System)."
    },
    {
        q: "Qual é uma das principais funções de um LIMS?",
        a: [
            "Editar imagens de microscopia",
            "Gerenciar amostras, análises e resultados",
            "Controlar exclusivamente o estoque financeiro",
            "Substituir todos os equipamentos do laboratório"
        ],
        correct: 1,
        explain: "O LIMS organiza informações das amostras, solicitações, etapas de análise e resultados, apoiando o fluxo de trabalho do laboratório."
    },
    {
        q: "O que é rastreabilidade no contexto de um LIMS?",
        a: [
            "Apagar registros antigos automaticamente",
            "Alterar resultados sem histórico",
            "Acompanhar o histórico e as etapas de uma amostra",
            "Criar apresentações para reuniões"
        ],
        correct: 2,
        explain: "A rastreabilidade permite acompanhar o percurso da amostra e consultar registros, responsáveis, datas e alterações realizadas."
    },
    {
        q: "Qual informação ajuda a identificar uma amostra de forma única?",
        a: [
            "A cor da bancada",
            "Um código ou identificador exclusivo",
            "O nome do equipamento mais próximo",
            "A preferência do analista"
        ],
        correct: 1,
        explain: "Um identificador único diferencia cada amostra e ajuda a evitar trocas durante o recebimento, processamento e análise."
    },
    {
        q: "Qual é a principal finalidade de um ELN?",
        a: [
            "Registrar experimentos, procedimentos e observações digitalmente",
            "Monitorar apenas a temperatura da sala",
            "Emitir etiquetas de transporte",
            "Controlar a manutenção predial"
        ],
        correct: 0,
        explain: "O ELN (Electronic Laboratory Notebook) funciona como um caderno de laboratório digital para documentar experimentos, procedimentos, observações e conclusões."
    },
    {
        q: "Como LIMS e ELN podem trabalhar juntos?",
        a: [
            "Um impede o uso do outro",
            "Ambos servem apenas para armazenar arquivos de imagem",
            "O LIMS gerencia amostras e fluxos; o ELN documenta experimentos e conhecimento científico",
            "Eles substituem a necessidade de procedimentos laboratoriais"
        ],
        correct: 2,
        explain: "LIMS e ELN são complementares: o LIMS dá suporte à gestão operacional das amostras e análises, enquanto o ELN registra o contexto experimental e científico."
    }
];


/* =========================================
   VARIÁVEIS DO QUIZ
========================================= */

let currentQuestion = 0;
let correctCount = 0;
let answered = false;


/* =========================================
   ELEMENTOS HTML
========================================= */

const quizCounter = document.getElementById("quiz-counter");
const quizScore = document.getElementById("quiz-score");
const quizProgress = document.getElementById("quiz-progress-fill");
const quizQuestionArea = document.getElementById("quiz-question-area");
const quizNext = document.getElementById("quiz-next");
const quizBottom = document.getElementById("quiz-bottom");

let quizQuestion;
let quizAnswers;
let quizFeedback;


/* =========================================
   ATUALIZAR ELEMENTOS
========================================= */

function updateElements() {

    quizQuestion = document.getElementById("quiz-question");
    quizAnswers = document.getElementById("quiz-answers");
    quizFeedback = document.getElementById("quiz-feedback");

}


/* =========================================
   MOSTRAR PERGUNTA
========================================= */

function renderQuestion() {

    answered = false;

    updateElements();

    const item = questions[currentQuestion];

    /* CONTADOR */

    quizCounter.textContent =
        `Pergunta ${currentQuestion + 1} de ${questions.length}`;

    quizScore.textContent =
        `Acertos: ${correctCount}`;


    /* PROGRESSO */

    quizProgress.style.width =
        `${(currentQuestion / questions.length) * 100}%`;


    /* PERGUNTA */

    quizQuestion.textContent = item.q;


    /* LIMPAR FEEDBACK */

    quizFeedback.innerHTML = "";


    /* BOTÃO */

    quizNext.disabled = true;

    quizNext.textContent =
        currentQuestion === questions.length - 1
            ? "Ver resultado"
            : "Próxima pergunta";


    /* ANIMAÇÃO */

    quizQuestionArea.classList.remove("quiz-content");

    void quizQuestionArea.offsetWidth;

    quizQuestionArea.classList.add("quiz-content");


    /* CRIAR ALTERNATIVAS */

    quizAnswers.innerHTML = item.a.map((answer, i) => {

        const letter = String.fromCharCode(65 + i);

        return `
            <button
                class="quiz-answer"
                type="button"
                data-index="${i}"
                aria-label="Alternativa ${letter}: ${answer}"
            >

                <span class="quiz-letter">${letter}</span>

                <span class="quiz-answer-text">${answer}</span>

                <span class="quiz-mark" aria-hidden="true"></span>

            </button>
        `;

    }).join("");


    /* EVENTO DE CLIQUE */

    document.querySelectorAll(".quiz-answer").forEach(button => {

        button.addEventListener("click", () => {

            chooseAnswer(Number(button.dataset.index));

        });

    });

}


/* =========================================
   VERIFICAR RESPOSTA
========================================= */

function chooseAnswer(choice) {

    if (answered) return;

    answered = true;

    const item = questions[currentQuestion];

    const isCorrect = choice === item.correct;


    /* SOMAR ACERTO */

    if (isCorrect) {

        correctCount++;

    }


    /* COLORIR ALTERNATIVAS */

    document.querySelectorAll(".quiz-answer").forEach((button, i) => {

        button.disabled = true;

        const mark = button.querySelector(".quiz-mark");


        /* ALTERNATIVA CORRETA */

        if (i === item.correct) {

            button.classList.add("correct");

            mark.textContent = "✓";

        }


        /* ALTERNATIVA ERRADA SELECIONADA */

        if (i === choice && !isCorrect) {

            button.classList.add("wrong");

            mark.textContent = "×";

        }

    });


    /* CRIAR FEEDBACK */

    const feedback = document.createElement("div");

    feedback.className =
        `quiz-feedback ${isCorrect ? "" : "incorrect"}`;

    feedback.innerHTML = `
        <strong>${isCorrect ? "Correto!" : "Não foi dessa vez."}</strong>
        ${item.explain}
    `;


    /* MOSTRAR FEEDBACK */

    quizFeedback.appendChild(feedback);


    /* ATUALIZAR ACERTOS */

    quizScore.textContent = `Acertos: ${correctCount}`;


    /* LIBERAR PRÓXIMA */

    quizNext.disabled = false;

}


/* =========================================
   AVANÇAR
========================================= */

function nextQuestion() {

    if (!answered) return;


    if (currentQuestion < questions.length - 1) {

        currentQuestion++;

        renderQuestion();

    } else {

        showResult();

    }

}


/* =========================================
   RESULTADO FINAL
========================================= */

function showResult() {

    quizCounter.textContent = "Quiz concluído";

    quizScore.textContent = `Acertos: ${correctCount}`;

    quizProgress.style.width = "100%";


    quizQuestionArea.innerHTML = `

        <div class="quiz-result">

            <span class="quiz-result-label">
                Você concluiu as 6 perguntas.
            </span>

            <h2>Seu resultado</h2>

            <div class="quiz-result-score">
                ${correctCount}/6
            </div>

            <p>
                ${
                    correctCount === 6
                        ? "Excelente! Você demonstrou ótimo domínio dos fundamentos de LIMS e ELN."
                        : correctCount >= 4
                            ? "Muito bem! Você já conhece conceitos importantes. Continue praticando para consolidar o aprendizado."
                            : "Você concluiu a atividade! Revise os fundamentos de LIMS e ELN e tente novamente para reforçar o conteúdo."
                }
            </p>

            <button class="quiz-next" id="quiz-restart" type="button">
                Refazer quiz
            </button>

        </div>

    `;


    /* ESCONDER RODAPÉ */

    quizBottom.style.display = "none";


    /* EVENTO REINICIAR */

    document.getElementById("quiz-restart")
        .addEventListener("click", restartQuiz);

}


/* =========================================
   REINICIAR
========================================= */

function restartQuiz() {

    currentQuestion = 0;

    correctCount = 0;

    answered = false;


    /* RESTAURAR RODAPÉ */

    quizBottom.style.display = "flex";


    /* RECRIAR ESTRUTURA DA PERGUNTA */

    quizQuestionArea.innerHTML = `

        <h2 id="quiz-question"></h2>

        <p class="quiz-subtitle">
            Escolha uma alternativa.
        </p>

        <div class="quiz-answers" id="quiz-answers"></div>

        <div id="quiz-feedback"></div>

    `;


    /* ATUALIZAR REFERÊNCIAS */

    updateElements();


    /* RECOMEÇAR */

    renderQuestion();

}


/* =========================================
   BOTÃO PRÓXIMA
========================================= */

quizNext.addEventListener("click", nextQuestion);


/* =========================================
   ATALHOS DO TECLADO
========================================= */

document.addEventListener("keydown", event => {

    /* TECLAS 1, 2, 3 E 4 */

    if (
        ["1", "2", "3", "4"].includes(event.key) &&
        !answered
    ) {

        const index = Number(event.key) - 1;

        const button = document.querySelector(
            `.quiz-answer[data-index="${index}"]`
        );

        if (button) {

            button.click();

        }

    }


    /* ENTER PARA AVANÇAR */

    if (
        event.key === "Enter" &&
        answered &&
        !quizNext.disabled &&
        quizBottom.style.display !== "none"
    ) {

        nextQuestion();

    }

});


/* =========================================
   INICIAR QUIZ
========================================= */

renderQuestion();


