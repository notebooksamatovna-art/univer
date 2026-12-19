
const questions = [
    {
        question: "Мемлекеттік грант дегеніміз не?",
        answers: [
            "Ақылы оқу түрі",
            "Мемлекет қаржыландыратын білім алу мүмкіндігі",
            "Шетелде оқу бағдарламасы"
        ],
        correct: 1
    },
    {
        question: "ҰБТ-ға тіркелу қай сайтта жүргізіледі?",
        answers: [
            "egov.kz",
            "google.com",
            "app.testcenter.kz"
        ],
        correct: 2
    },
    {
        question: "Колледжден кейін не істеуге болады?",
        answers: [
            "Университетке түсу",
            "Тек жұмыс істеу",
            "Білім алуды жалғастыру мүмкін емес"
        ],
        correct: 0
    }
];

let current = 0;
let score = 0;
let selected = null;

const questionEl = document.getElementById("question");
const answersEl = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");

function showQuestion() {
    selected = null;

    const q = questions[current];

    document.getElementById("questionNumber").textContent =
        `СҰРАҚ 0${current + 1} / 0${questions.length}`;

    document.getElementById("score").textContent =
        `${score} ұпай`;

    document.getElementById("progressBar").style.width =
        `${((current + 1) / questions.length) * 100}%`;

    questionEl.textContent = q.question;
    answersEl.innerHTML = "";

    q.answers.forEach((answer, index) => {
        const option = document.createElement("div");

        option.className = "answer-option";
        option.textContent = answer;

        option.addEventListener("click", () => {
            if (selected !== null) return;

            selected = index;

            document.querySelectorAll(".answer-option")
                .forEach(item => item.classList.remove("selected"));

            option.classList.add("selected");
            nextBtn.disabled = false;
        });

        answersEl.appendChild(option);
    });

    nextBtn.textContent =
        current === questions.length - 1
        ? "Нәтижені көру →"
        : "Келесі сұрақ →";

    nextBtn.disabled = true;
    document.getElementById("quizResult").textContent = "";
}

nextBtn.addEventListener("click", () => {
    if (selected === null) return;

    const correct = questions[current].correct;
    const options = document.querySelectorAll(".answer-option");

    options[correct].classList.add("correct");

    if (selected === correct) {
        score++;
    } else {
        options[selected].classList.add("wrong");
    }

    document.getElementById("score").textContent =
        `${score} ұпай`;

    nextBtn.disabled = true;

    setTimeout(() => {
        current++;

        if (current < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 800);
});

function showResult() {
    document.getElementById("questionNumber").textContent =
        "ТЕСТ АЯҚТАЛДЫ";

    document.getElementById("progressBar").style.width = "100%";

    questionEl.textContent = "Тест нәтижесі";

    answersEl.innerHTML = `
        <h2>${score} / ${questions.length}</h2>
        <p>Дұрыс жауап саны</p>
    `;

    document.getElementById("quizResult").textContent =
        score === 3 ? "Өте жақсы нәтиже!" :
        score === 2 ? "Жақсы нәтиже! Тағы да қайталап көр." :
        "Көбірек дайындал! Сенің қолыңнан келеді.";

    nextBtn.textContent = "Қайта тапсыру ↻";
    nextBtn.disabled = false;

    nextBtn.onclick = () => {
        current = 0;
        score = 0;
        nextBtn.onclick = null;
        nextBtn.addEventListener("click", () => {}, { once: true });
        showQuestion();
    };
}

showQuestion();

// Кері байланыс
document.getElementById("contactForm").addEventListener(
    "submit", function(event) {
        event.preventDefault();

        alert("Хабарламаңыз қабылданды! Рақмет.");

        this.reset();
    }
);
