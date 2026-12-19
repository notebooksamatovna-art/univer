
const translations = {
    kk: {
        navHome: "Басты бет",
        navTests: "Тесттер",
        navAdmin: "Басқару",
        footer: "Біліміңді тексер — өзіңді дамыт!",
        welcome: "БІЛІМІҢДІ ЖАҢА ДЕҢГЕЙГЕ КӨТЕР",
        description: "Q-Test — білім деңгейіңді тексеруге, жаңа дағдыларды дамытуға және өз нәтижеңді бағалауға арналған онлайн тестілеу платформасы.",
        start: "Тестілеуді бастау",
        testsTitle: "Тесттер жинағы",
        testsDescription: "Өзіңе қажетті бағытты таңдап, біліміңді тексер.",
        questions: "сұрақ",
        minutes: "минут",
        begin: "Тестті бастау",
        question: "Сұрақ",
        next: "Келесі",
        finish: "Аяқтау",
        previous: "Алдыңғы",
        result: "Тест нәтижесі",
        correct: "Дұрыс",
        incorrect: "Қате",
        total: "Барлығы",
        retry: "Қайта тапсыру",
        back: "Тесттерге оралу",
        adminTitle: "Тесттерді басқару",
        addTest: "Жаңа тест қосу",
        testName: "Тест атауы",
        testDescription: "Тест сипаттамасы",
        addQuestion: "Сұрақ қосу",
        questionText: "Сұрақ мәтіні",
        option: "Жауап нұсқасы",
        correctAnswer: "Дұрыс жауап",
        save: "Тестті сақтау",
        delete: "Өшіру",
        noTests: "Әзірге тесттер жоқ.",
        selectAnswer: "Жауап нұсқасын таңдаңыз.",
        saved: "Тест сәтті қосылды!",
        best: "Ең жоғары нәтиже",
        timeUp: "Уақыт аяқталды!",
        adminHint: "Әр сұраққа төрт жауап нұсқасын енгізіп, дұрыс жауапты таңдаңыз.",
        testExists: "Бұл атаумен тест бұрыннан бар.",
        fillFields: "Барлық қажетті өрістерді толтырыңыз.",
        questionNumber: "Сұрақ",
        noQuestions: "Тестте сұрақтар жоқ."
    },
    ru: {
        navHome: "Главная",
        navTests: "Тесты",
        navAdmin: "Управление",
        footer: "Проверяй знания — развивай себя!",
        welcome: "ПОДНИМИ СВОИ ЗНАНИЯ НА НОВЫЙ УРОВЕНЬ",
        description: "Q-Test — онлайн-платформа для проверки знаний, развития новых навыков и оценки собственных результатов.",
        start: "Начать тестирование",
        testsTitle: "Каталог тестов",
        testsDescription: "Выбери интересующее направление и проверь свои знания.",
        questions: "вопросов",
        minutes: "минут",
        begin: "Начать тест",
        question: "Вопрос",
        next: "Далее",
        finish: "Завершить",
        previous: "Назад",
        result: "Результат теста",
        correct: "Правильно",
        incorrect: "Неправильно",
        total: "Всего",
        retry: "Пройти снова",
        back: "Вернуться к тестам",
        adminTitle: "Управление тестами",
        addTest: "Добавить новый тест",
        testName: "Название теста",
        testDescription: "Описание теста",
        addQuestion: "Добавить вопрос",
        questionText: "Текст вопроса",
        option: "Вариант ответа",
        correctAnswer: "Правильный ответ",
        save: "Сохранить тест",
        delete: "Удалить",
        noTests: "Пока нет тестов.",
        selectAnswer: "Выберите вариант ответа.",
        saved: "Тест успешно добавлен!",
        best: "Лучший результат",
        timeUp: "Время вышло!",
        adminHint: "Добавьте четыре варианта ответа для каждого вопроса и выберите правильный.",
        testExists: "Тест с таким названием уже существует.",
        fillFields: "Заполните все необходимые поля.",
        questionNumber: "Вопрос",
        noQuestions: "В тесте нет вопросов."
    }
};

let language = localStorage.getItem("qtest-language") || "kk";

const sampleTests = [
    {
        id: "html",
        icon: "</>",
        title: {
            kk: "HTML негіздері",
            ru: "Основы HTML"
        },
        description: {
            kk: "HTML тілінің негізгі тегтері мен құрылымын тексер.",
            ru: "Проверь знания основных тегов и структуры HTML."
        },
        time: 10,
        questions: [
            {
                q: {kk:"HTML нені білдіреді?",ru:"Что означает HTML?"},
                a: ["HyperText Markup Language","HighText Machine Language","HyperTool Multi Language","Home Text Markup Language"],
                r: ["Гипермәтіндік белгілеу тілі","Язык гипертекстовой разметки"],
                c: 0
            },
            {
                q: {kk:"HTML құжатының негізгі тегі қайсы?",ru:"Какой тег является основным в HTML-документе?"},
                a: ["<body>","<html>","<head>","<main>"],
                c: 1
            },
            {
                q: {kk:"Ең үлкен тақырып тақырыбы қай тегпен беріледі?",ru:"Каким тегом задаётся самый большой заголовок?"},
                a: ["<h6>","<head>","<h1>","<title>"],
                c: 2
            },
            {
                q: {kk:"Сілтеме жасау үшін қандай тег қолданылады?",ru:"Какой тег используется для создания ссылки?"},
                a: ["<a>","<link>","<href>","<url>"],
                c: 0
            },
            {
                q: {kk:"Суретті енгізу үшін қандай тег қолданылады?",ru:"Какой тег используется для вставки изображения?"},
                a: ["<picture>","<image>","<img>","<src>"],
                c: 2
            },
            {
                q: {kk:"Мәтіндік абзац қай тегпен жазылады?",ru:"Каким тегом создаётся текстовый абзац?"},
                a: ["<text>","<p>","<paragraph>","<h1>"],
                c: 1
            },
            {
                q: {kk:"HTML-де тізім элементі қандай тегпен белгіленеді?",ru:"Каким тегом обозначается элемент списка в HTML?"},
                a: ["<ul>","<ol>","<li>","<list>"],
                c: 2
            },
            {
                q: {kk:"Құжаттың көрінетін бөлігі қай тегтің ішінде орналасады?",ru:"Внутри какого тега находится видимая часть документа?"},
                a: ["<head>","<body>","<meta>","<title>"],
                c: 1
            },
            {
                q: {kk:"Кесте құру үшін қандай тег қолданылады?",ru:"Какой тег используется для создания таблицы?"},
                a: ["<table>","<tab>","<tr>","<td>"],
                c: 0
            },
            {
                q: {kk:"HTML файлының кеңейтілімі қандай?",ru:"Какое расширение имеет HTML-файл?"},
                a: [".css",".js",".html",".php"],
                c: 2
            }
        ]
    },
    {
        id: "css",
        icon: "#",
        title: {
            kk: "CSS негіздері",
            ru: "Основы CSS"
        },
        description: {
            kk: "Веб-бетті безендіру және стиль беру білімін тексер.",
            ru: "Проверь знания оформления и стилизации веб-страниц."
        },
        time: 10,
        questions: [
            {
                q: {kk:"CSS нені білдіреді?",ru:"Что означает CSS?"},
                a: ["Computer Style Sheets","Cascading Style Sheets","Creative Style System","Colorful Style Sheets"],
                c: 1
            },
            {
                q: {kk:"CSS не үшін қолданылады?",ru:"Для чего используется CSS?"},
                a: ["Деректер сақтау","Веб-бетті безендіру","Сервер құру","Мәліметтерді есептеу"],
                r: ["Хранение данных","Оформление веб-страницы","Создание сервера","Вычисление данных"],
                c: 1
            },
            {
                q: {kk:"Мәтін түсін өзгерту қасиеті қандай?",ru:"Какое свойство изменяет цвет текста?"},
                a: ["background","font-size","color","text-style"],
                c: 2
            },
            {
                q: {kk:"Фон түсін өзгерту қасиеті қандай?",ru:"Какое свойство изменяет цвет фона?"},
                a: ["background-color","color","font","border"],
                c: 0
            },
            {
                q: {kk:"CSS файлының кеңейтілімі қандай?",ru:"Какое расширение имеет CSS-файл?"},
                a: [".html",".css",".js",".xml"],
                c: 1
            },
            {
                q: {kk:"Элементтің сыртқы арақашықтығын қандай қасиет анықтайды?",ru:"Какое свойство задаёт внешний отступ элемента?"},
                a: ["padding","margin","border","width"],
                c: 1
            },
            {
                q: {kk:"Элементтің ішкі арақашықтығы қандай қасиетпен беріледі?",ru:"Какое свойство задаёт внутренний отступ элемента?"},
                a: ["margin","padding","display","position"],
                c: 1
            },
            {
                q: {kk:"Мәтін өлшемін өзгертетін қасиет қайсы?",ru:"Какое свойство изменяет размер текста?"},
                a: ["font-size","font-color","text-align","size"],
                c: 0
            },
            {
                q: {kk:"Flexbox қосу үшін қандай мән қолданылады?",ru:"Какое значение используется для включения Flexbox?"},
                a: ["display: block","display: flex","position: flex","flex: display"],
                c: 1
            },
            {
                q: {kk:"Дөңгеленген бұрыш жасау қасиеті қандай?",ru:"Какое свойство создаёт скруглённые углы?"},
                a: ["border-radius","border-style","border-width","corner"],
                c: 0
            }
        ]
    },
    {
        id: "javascript",
        icon: "JS",
        title: {
            kk: "JavaScript негіздері",
            ru: "Основы JavaScript"
        },
        description: {
            kk: "JavaScript бағдарламалау тілінің негізгі мүмкіндіктерін тексер.",
            ru: "Проверь знания основных возможностей языка JavaScript."
        },
        time: 10,
        questions: [
            {
                q: {kk:"JavaScript қандай тіл?",ru:"Что представляет собой JavaScript?"},
                a: ["Белгілеу тілі","Бағдарламалау тілі","Деректер базасы","Операциялық жүйе"],
                r: ["Язык разметки","Язык программирования","База данных","Операционная система"],
                c: 1
            },
            {
                q: {kk:"Айнымалы жариялау үшін қандай кілт сөз қолданылады?",ru:"Какое ключевое слово используется для объявления переменной?"},
                a: ["var","print","style","html"],
                c: 0
            },
            {
                q: {kk:"Консольге ақпарат шығару әдісі қандай?",ru:"Какой метод выводит информацию в консоль?"},
                a: ["console.log()","print()","document.writeText()","output()"],
                c: 0
            },
            {
                q: {kk:"Қай оператор қосу амалын орындайды?",ru:"Какой оператор выполняет сложение?"},
                a: ["-","*","+","/"],
                c: 2
            },
            {
                q: {kk:"Массив қандай жақшамен жазылады?",ru:"Какими скобками записывается массив?"},
                a: ["{}","[]","()","<>"],
                c: 1
            },
            {
                q: {kk:"Функция жариялау үшін қандай сөз қолданылады?",ru:"Какое слово используется для объявления функции?"},
                a: ["function","class","return","const"],
                c: 0
            },
            {
                q: {kk:"Қатаң теңдік операторы қайсы?",ru:"Какой оператор обозначает строгое равенство?"},
                a: ["=","==","===","!="],
                c: 2
            },
            {
                q: {kk:"HTML элементін ID арқылы табу әдісі қандай?",ru:"Какой метод находит HTML-элемент по ID?"},
                a: ["getElementById()","queryByClass()","findElement()","getByName()"],
                c: 0
            },
            {
                q: {kk:"Шартты тексеру үшін қандай оператор қолданылады?",ru:"Какой оператор используется для проверки условия?"},
                a: ["for","if","while","break"],
                c: 1
            },
            {
                q: {kk:"JavaScript файлының кеңейтілімі қандай?",ru:"Какое расширение имеет JavaScript-файл?"},
                a: [".css",".html",".js",".json"],
                c: 2
            }
        ]
    }
];

let tests = [...sampleTests];
let currentTest = null;
let currentQuestion = 0;
let answers = [];
let timer = null;
let timeLeft = 0;

const app = document.getElementById("app");

document.getElementById("year").textContent = new Date().getFullYear();

function t(key) {
    return translations[language][key] || key;
}

function textOf(value) {
    return typeof value === "object" ? value[language] : value;
}

function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[char]);
}

function updateLanguageButton() {
    document.getElementById("langBtn").textContent =
        language === "kk" ? "RU" : "KZ";
}

function updateNavigation(active) {
    document.querySelectorAll(".nav-link").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.action === active
        );
    });
}

function showHome() {
    stopTimer();
    updateNavigation("home");

    const totalQuestions = tests.reduce(
        (sum, test) => sum + test.questions.length, 0
    );

    app.innerHTML = `
        <section class="hero">
            <h1>${t("welcome")}</h1>
            <p>${t("description")}</p>
            <button class="primary-btn" data-action="tests">
                ${t("start")} →
            </button>
        </section>

        <section class="stats">
            <div class="stat-card">
                <h3>${tests.length}</h3>
                <p>${language === "kk" ? "Тест саны" : "Количество тестов"}</p>
            </div>
            <div class="stat-card">
                <h3>${totalQuestions}</h3>
                <p>${language === "kk" ? "Сұрақ саны" : "Количество вопросов"}</p>
            </div>
            <div class="stat-card">
                <h3>2</h3>
                <p>${language === "kk" ? "Қолжетімді тіл" : "Доступных языка"}</p>
            </div>
        </section>

        <h2 class="section-title">
            ${language === "kk" ? "Танымал тесттер" : "Популярные тесты"}
        </h2>

        <div class="test-grid">
            ${tests.slice(0, 3).map(test => testCard(test)).join("")}
        </div>
    `;
}

function testCard(test) {
    const best = Number(localStorage.getItem("qtest-best-" + test.id) || 0);

    return `
        <article class="test-card">
            <div class="test-icon">${escapeHTML(test.icon || "Q")}</div>
            <h3>${escapeHTML(textOf(test.title))}</h3>
            <p>${escapeHTML(textOf(test.description))}</p>

            <p style="margin-top:15px;font-size:13px;">
                ${test.questions.length} ${t("questions")}
                · ${test.time} ${t("minutes")}
            </p>

            ${best ? `<p style="margin-top:10px;font-size:13px;">
                ${t("best")}: ${best}%
            </p>` : ""}

            <button class="primary-btn"
                data-start="${escapeHTML(test.id)}">
                ${t("begin")} →
            </button>
        </article>
    `;
}

function showTests() {
    stopTimer();
    updateNavigation("tests");

    app.innerHTML = `
        <h1 class="section-title">${t("testsTitle")}</h1>
        <p class="section-subtitle">${t("testsDescription")}</p>

        <div class="test-grid">
            ${tests.map(test => testCard(test)).join("")}
        </div>

        ${tests.length === 0 ? `<p>${t("noTests")}</p>` : ""}
    `;
}

function startTest(id) {
    const test = tests.find(item => item.id === id);
    if (!test) return;

    if (!test.questions.length) {
        alert(t("noQuestions"));
        return;
    }

    currentTest = test;
    currentQuestion = 0;
    answers = new Array(test.questions.length).fill(null);
    timeLeft = test.time * 60;

    showQuestion();
    startTimer();
}

function showQuestion() {
    if (!currentTest) return;

    const question = currentTest.questions[currentQuestion];
    const progress = ((currentQuestion + 1) / currentTest.questions.length) * 100;

    app.innerHTML = `
        <div class="quiz-header">
            <div>
                <h2>${escapeHTML(textOf(currentTest.title))}</h2>
                <p style="color:#777;margin-top:8px;">
                    ${t("question")} ${currentQuestion + 1}
                    / ${currentTest.questions.length}
                </p>
            </div>
            <div class="timer" id="timer">
                ${formatTime(timeLeft)}
            </div>
        </div>

        <div class="progress-wrap">
            <div class="progress-bar" style="width:${progress}%"></div>
        </div>

        <section class="question-card">
            <h2>${escapeHTML(textOf(question.q))}</h2>

            <div class="answers">
                ${question.a.map((option, index) => `
                    <label class="answer-option
                        ${answers[currentQuestion] === index ? "selected" : ""}">
                        <input type="radio" name="answer"
                            value="${index}"
                            ${answers[currentQuestion] === index ? "checked" : ""}>
                        <span>${escapeHTML(
                            question.r && language === "ru"
                                ? question.r[index]
                                : option
                        )}</span>
                    </label>
                `).join("")}
            </div>

            <div class="quiz-actions">
                <button class="secondary-btn" id="previousBtn"
                    ${currentQuestion === 0 ? "disabled" : ""}>
                    ← ${t("previous")}
                </button>

                <button class="primary-btn" id="nextBtn">
                    ${currentQuestion === currentTest.questions.length - 1
                        ? t("finish")
                        : t("next") + " →"}
                </button>
            </div>
        </section>
    `;

    document.querySelectorAll('input[name="answer"]').forEach(input => {
        input.addEventListener("change", () => {
            answers[currentQuestion] = Number(input.value);
            document.querySelectorAll(".answer-option").forEach(option => {
                option.classList.remove("selected");
            });
            input.closest(".answer-option").classList.add("selected");
        });
    });

    document.getElementById("previousBtn").addEventListener("click", () => {
        if (currentQuestion > 0) {
            currentQuestion--;
            showQuestion();
        }
    });

    document.getElementById("nextBtn").addEventListener("click", () => {
        if (answers[currentQuestion] === null) {
            alert(t("selectAnswer"));
            return;
        }

        if (currentQuestion === currentTest.questions.length - 1) {
            finishTest();
        } else {
            currentQuestion++;
            showQuestion();
        }
    });
}

function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const remaining = seconds % 60;

    return `${String(minutes).padStart(2, "0")}:${String(remaining).padStart(2, "0")}`;
}

function startTimer() {
    stopTimer();

    timer = setInterval(() => {
        timeLeft--;

        const timerElement = document.getElementById("timer");
        if (timerElement) {
            timerElement.textContent = formatTime(timeLeft);
        }

        if (timeLeft <= 0) {
            stopTimer();
            finishTest(true);
        }
    }, 1000);
}

function stopTimer() {
    if (timer) {
        clearInterval(timer);
        timer = null;
    }
}

function finishTest(timeExpired = false) {
    stopTimer();

    const correct = currentTest.questions.filter(
        (question, index) => answers[index] === question.c
    ).length;

    const total = currentTest.questions.length;
    const incorrect = total - correct;
    const percentage = Math.round((correct / total) * 100);

    const storageKey = "qtest-best-" + currentTest.id;
    const previousBest = Number(localStorage.getItem(storageKey) || 0);

    if (percentage > previousBest) {
        localStorage.setItem(storageKey, percentage);
    }

    app.innerHTML = `
        <section class="result-card">
            <h2>${t("result")}</h2>

            <p style="color:#777;margin-top:10px;">
                ${escapeHTML(textOf(currentTest.title))}
            </p>

            <div class="result-score">${percentage}%</div>

            <div class="result-details">
                <div>
                    <strong>${correct}</strong>
                    <span>${t("correct")}</span>
                </div>
                <div>
                    <strong>${incorrect}</strong>
                    <span>${t("incorrect")}</span>
                </div>
                <div>
                    <strong>${total}</strong>
                    <span>${t("total")}</span>
                </div>
            </div>

            <p style="color:#777;margin-bottom:15px;">
                ${timeExpired ? t("timeUp") : ""}
            </p>

            <p style="margin-bottom:20px;">
                ${t("best")}: ${Math.max(previousBest, percentage)}%
            </p>

            <button class="primary-btn" data-retry="${currentTest.id}">
                ${t("retry")}
            </button>

            <button class="secondary-btn" data-action="tests">
                ${t("back")}
            </button>
        </section>
    `;
}

function showAdmin() {
    stopTimer();
    updateNavigation("admin");

    app.innerHTML = `
        <h1 class="section-title">${t("adminTitle")}</h1>

        <section class="panel">
            <h2>${t("addTest")}</h2>
            <p style="color:#777;line-height:1.7;margin-bottom:25px;">
                ${t("adminHint")}
            </p>

            <form id="testForm">
                <div class="form-group">
                    <label>${t("testName")} (KZ)</label>
                    <input id="titleKk" required>
                </div>

                <div class="form-group">
                    <label>${t("testName")} (RU)</label>
                    <input id="titleRu" required>
                </div>

                <div class="form-group">
                    <label>${t("testDescription")} (KZ)</label>
                    <textarea id="descKk" required></textarea>
                </div>

                <div class="form-group">
                    <label>${t("testDescription")} (RU)</label>
                    <textarea id="descRu" required></textarea>
                </div>

                <div id="questionFields"></div>

                <button type="button" class="secondary-btn" id="addQuestionBtn">
                    + ${t("addQuestion")}
                </button>

                <br>

                <button type="submit" class="primary-btn">
                    ${t("save")}
                </button>
            </form>
        </section>

        <section class="panel">
            <h2>${t("testsTitle")}</h2>
            <div id="adminTestList">
                ${tests.map(test => `
                    <div style="display:flex;justify-content:space-between;
                        align-items:center;gap:15px;padding:15px 0;
                        border-bottom:1px solid #eee;">
                        <span>${escapeHTML(textOf(test.title))}</span>
                        <button class="danger-btn" data-delete="${escapeHTML(test.id)}">
                            ${t("delete")}
                        </button>
                    </div>
                `).join("")}
            </div>
        </section>
    `;

    addQuestionField();

    document.getElementById("addQuestionBtn").addEventListener("click", addQuestionField);

    document.getElementById("testForm").addEventListener("submit", saveNewTest);
}

let questionFieldCount = 0;

function addQuestionField() {
    const container = document.getElementById("questionFields");
    const number = questionFieldCount++;

    const block = document.createElement("div");
    block.className = "panel";
    block.style.boxShadow = "none";
    block.style.padding = "20px";
    block.style.marginTop = "20px";

    block.innerHTML = `
        <h3 style="margin-bottom:20px;">
            ${t("questionNumber")} ${number + 1}
        </h3>

        <div class="form-group">
            <label>${t("questionText")} (KZ)</label>
            <input class="q-kk" required>
        </div>

        <div class="form-group">
            <label>${t("questionText")} (RU)</label>
            <input class="q-ru" required>
        </div>

        ${[0,1,2,3].map(index => `
            <div class="form-group">
                <label>${t("option")} ${index + 1} (KZ)</label>
                <input class="option-kk" required>
                <label style="margin-top:10px;">${t("option")} ${index + 1} (RU)</label>
                <input class="option-ru" required>
            </div>
        `).join("")}

        <div class="form-group">
            <label>${t("correctAnswer")}</label>
            <select class="correct-index">
                <option value="0">1</option>
                <option value="1">2</option>
                <option value="2">3</option>
                <option value="3">4</option>
            </select>
        </div>
    `;

    container.appendChild(block);
}

function saveNewTest(event) {
    event.preventDefault();

    const titleKk = document.getElementById("titleKk").value.trim();
    const titleRu = document.getElementById("titleRu").value.trim();

    if (!titleKk || !titleRu) {
        alert(t("fillFields"));
        return;
    }

    const id = "custom-" + Date.now();

    const questionBlocks = [
        ...document.querySelectorAll("#questionFields > .panel")
    ];

    const questions = questionBlocks.map(block => {
        const qKk = block.querySelector(".q-kk").value.trim();
        const qRu = block.querySelector(".q-ru").value.trim();

        const optionsKk = [...block.querySelectorAll(".option-kk")]
            .map(input => input.value.trim());

        const optionsRu = [...block.querySelectorAll(".option-ru")]
            .map(input => input.value.trim());

        return {
            q: { kk: qKk, ru: qRu },
            a: optionsKk,
            r: optionsRu,
            c: Number(block.querySelector(".correct-index").value)
        };
    });

    if (!questions.length || questions.some(question =>
        !question.q.kk ||
        !question.q.ru ||
        question.a.some(option => !option) ||
        question.r.some(option => !option)
    )) {
        alert(t("fillFields"));
        return;
    }

    const newTest = {
        id,
        icon: "Q",
        title: { kk: titleKk, ru: titleRu },
        description: {
            kk: document.getElementById("descKk").value.trim(),
            ru: document.getElementById("descRu").value.trim()
        },
        time: 10,
        questions
    };

    tests.push(newTest);
    saveTests();

    alert(t("saved"));
    questionFieldCount = 0;
    showAdmin();
}

function saveTests() {
    const customTests = tests.filter(test =>
        String(test.id).startsWith("custom-")
    );

    localStorage.setItem("qtest-custom-tests", JSON.stringify(customTests));
}

function loadTests() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("qtest-custom-tests") || "[]"
        );

        if (Array.isArray(saved)) {
            tests = [...sampleTests, ...saved];
        }
    } catch (error) {
        tests = [...sampleTests];
    }
}

function deleteTest(id) {
    if (!String(id).startsWith("custom-")) {
        alert(language === "kk"
            ? "Бастапқы тесттерді өшіруге болмайды."
            : "Нельзя удалить встроенные тесты.");
        return;
    }

    tests = tests.filter(test => test.id !== id);
    localStorage.removeItem("qtest-best-" + id);
    saveTests();
    showAdmin();
}

/* NAVIGATION AND BUTTON EVENTS */

document.addEventListener("click", event => {
    const actionButton = event.target.closest("[data-action]");
    const startButton = event.target.closest("[data-start]");
    const retryButton = event.target.closest("[data-retry]");
    const deleteButton = event.target.closest("[data-delete]");

    if (actionButton) {
        const action = actionButton.dataset.action;

        if (action === "home") showHome();
        if (action === "tests") showTests();
        if (action === "admin") showAdmin();
    }

    if (startButton) {
        startTest(startButton.dataset.start);
    }

    if (retryButton) {
        startTest(retryButton.dataset.retry);
    }

    if (deleteButton) {
        deleteTest(deleteButton.dataset.delete);
    }
});

document.getElementById("langBtn").addEventListener("click", () => {
    language = language === "kk" ? "ru" : "kk";
    localStorage.setItem("qtest-language", language);
    updateLanguageButton();

    if (currentTest && timer) {
        showQuestion();
    } else {
        showHome();
    }

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        if (translations[language][key]) {
            element.textContent = translations[language][key];
        }
    });
});

/* INITIALIZATION */

loadTests();
updateLanguageButton();
showHome();
S