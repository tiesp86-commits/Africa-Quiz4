const quizData = {

    paesi: [
        {
            question: "Quale di questi è un Paese africano?",
            answers: ["Kenya", "Perù", "Canada", "Giappone"],
            correct: 0
        },
        {
            question: "Quale Paese ospita le Piramidi di Giza?",
            answers: ["Egitto", "Ghana", "Nigeria", "Kenya"],
            correct: 0
        },
        {
            question: "Quale Paese si trova nell'Africa occidentale?",
            answers: ["Ghana", "India", "Brasile", "Spagna"],
            correct: 0
        }
    ],

    capitali: [
        {
            question: "Qual è la capitale del Ghana?",
            answers: ["Accra", "Nairobi", "Dakar", "Kampala"],
            correct: 0
        },
        {
            question: "Qual è la capitale del Kenya?",
            answers: ["Nairobi", "Accra", "Lagos", "Maputo"],
            correct: 0
        },
        {
            question: "Qual è la capitale dell'Egitto?",
            answers: ["Il Cairo", "Rabat", "Algeri", "Dakar"],
            correct: 0
        }
    ],

    cibo: [
        {
            question: "Il couscous è particolarmente diffuso in quale area?",
            answers: ["Nord Africa", "Nord Europa", "America del Sud", "Asia orientale"],
            correct: 0
        },
        {
            question: "Il jollof rice è molto conosciuto soprattutto in quale area?",
            answers: ["Africa occidentale", "Africa australe", "Europa", "America"],
            correct: 0
        }
    ],

    cultura: [
        {
            question: "Quale strumento è famoso nella musica dell'Africa occidentale?",
            answers: ["Djembe", "Arpa", "Fisarmonica", "Violino"],
            correct: 0
        },
        {
            question: "L'Africa ha una grande diversità linguistica?",
            answers: ["Sì", "No", "Solo in Egitto", "Solo in Sudafrica"],
            correct: 0
        }
    ],

    calcio: [
        {
            question: "Quale Paese ha ospitato i Mondiali FIFA 2010?",
            answers: ["Sudafrica", "Ghana", "Nigeria", "Egitto"],
            correct: 0
        },
        {
            question: "Quale Nazionale è conosciuta come 'Super Eagles'?",
            answers: ["Nigeria", "Kenya", "Algeria", "Mali"],
            correct: 0
        }
    ]
};


let currentCategory = "";
let questions = [];
let currentQuestion = 0;
let score = 0;
let timer;
let timeLeft = 15;
let answered = false;


/* AVVIA IL QUIZ */

function startQuiz(category) {

    currentCategory = category;

    questions = quizData[category];

    currentQuestion = 0;

    score = 0;

    showScreen("quiz");

    showQuestion();
}


/* MOSTRA DOMANDA */

function showQuestion() {

    answered = false;

    clearInterval(timer);

    const data = questions[currentQuestion];

    document.getElementById("question").textContent =
        data.question;

    document.getElementById("questionNumber").textContent =
        `Domanda ${currentQuestion + 1}/${questions.length}`;

    document.getElementById("score").textContent =
        `🏆 ${score}`;

    document.getElementById("nextButton").disabled = true;


    const progress =
        (currentQuestion / questions.length) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";


    const answers =
        document.getElementById("answers");

    answers.innerHTML = "";


    /* MESCOLA LE RISPOSTE */

    let shuffledAnswers = data.answers.map(
        function(answer, index) {

            return {
                text: answer,
                correct: index === data.correct
            };

        }
    );


    shuffledAnswers.sort(
        function() {
            return Math.random() - 0.5;
        }
    );


    /* CREA I PULSANTI */

    shuffledAnswers.forEach(
        function(item) {

            const button =
                document.createElement("button");

            button.className = "answer";

            button.textContent =
                item.text;

            button.onclick =
                function() {

                    selectAnswer(
                        item.correct,
                        button
                    );

                };

            answers.appendChild(button);

        }
    );


    startTimer();
}


/* TIMER */

function startTimer() {

    timeLeft = 15;

    updateTimer();

    timer = setInterval(
        function() {

            timeLeft--;

            updateTimer();

            if (timeLeft <= 0) {

                clearInterval(timer);

                timeOut();

            }

        },
        1000
    );
}


function updateTimer() {

    const timerElement =
        document.getElementById("timer");

    timerElement.textContent =
        "⏱️ " + timeLeft;

    if (timeLeft <= 5) {

        timerElement.classList.add("danger");

    } else {

        timerElement.classList.remove("danger");

    }
}


/* TEMPO SCADUTO */

function timeOut() {

    if (answered) return;

    answered = true;

    document.getElementById("nextButton")
        .disabled = false;
}


/* RISPOSTA */

function selectAnswer(isCorrect, button) {

    if (answered) return;

    answered = true;

    clearInterval(timer);


    if (isCorrect) {

        button.classList.add("correct");

        score++;

    } else {

        button.classList.add("wrong");

    }


    document.getElementById("score")
        .textContent =
        `🏆 ${score}`;

    document.getElementById("nextButton")
        .disabled = false;
}


/* PROSSIMA DOMANDA */

function nextQuestion() {

    currentQuestion++;

    if (currentQuestion >= questions.length) {

        showResult();

    } else {

        showQuestion();

    }
}


/* RISULTATO */

function showResult() {

    clearInterval(timer);

    showScreen("result");

    const total =
        questions.length;

    const percentage =
        Math.round((score / total) * 100);


    document.getElementById("finalScore")
        .textContent =
        `${score}/${total}`;

    document.getElementById("percentage")
        .textContent =
        `${percentage}%`;


    document.getElementById("resultMessage")
        .textContent =
        percentage >= 60
            ? "👏 Molto bene!"
            : "🌱 Continua a giocare e imparare!";
}


/* CAMBIA SCHERMATA */

function showScreen(screen) {

    document.querySelectorAll(".screen")
        .forEach(function(element) {

            element.classList.remove("active");

        });


    document.getElementById(screen)
        .classList.add("active");
}


/* HOME */

function goHome() {

    clearInterval(timer);

    showScreen("home");
}


/* RICOMINCIA */

function restartQuiz() {

    startQuiz(currentCategory);
}