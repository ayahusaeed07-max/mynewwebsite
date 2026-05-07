// --- Quiz Data & Logic ---
const quizData = [
    { q: "What is the main ingredient in our 'Secret Matcha'?", a: ["Coffee", "Matcha Green Tea", "Chocolate"], correct: "Matcha Green Tea" },
    { q: "How many liters are in our 'Gathering Drinks'?", a: ["0.5L", "1L", "2L"], correct: "1L" },
    { q: "Which drink is inspired by an Italian dessert?", a: ["Vanilla Latte", "Tiramisu Latte", "Americano"], correct: "Tiramisu Latte" },
    { q: "What is the price of a 'Waleefi Signature'?", a: ["2.3BD", "2.5BD", "1.8BD"], correct: "2.3BD" },
    { q: "Which of these is a Refreshing Cold Drink?", a: ["Spanish Latte", "Matcha Cheesecake", "Americano"], correct: "Americano" }
];

let currentQ = 0;
let score = 0;

function loadQuiz() {
    const qText = document.getElementById('question-text');
    const optCont = document.getElementById('options-container');
    const prog = document.getElementById('quiz-progress');
    const feedback = document.getElementById('quiz-feedback');

    if (currentQ >= quizData.length) {
        document.getElementById('quiz-wrapper').innerHTML = `<h3>Quiz Finished! Score: ${score}/5</h3><button class='btn-primary' onclick='location.reload()'>Restart</button>`;
        return;
    }

    feedback.textContent = "";
    prog.textContent = `Question ${currentQ + 1} of 5`;
    qText.textContent = quizData[currentQ].q;
    optCont.innerHTML = "";

    quizData[currentQ].a.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'quiz-btn';
        btn.textContent = opt;
        btn.onclick = () => {
            if (opt === quizData[currentQ].correct) {
                score++;
                feedback.textContent = "Correct! ✨";
                feedback.style.color = "green";
            } else {
                feedback.textContent = "Incorrect. It was " + quizData[currentQ].correct;
                feedback.style.color = "red";
            }
            currentQ++;
            setTimeout(loadQuiz, 1500);
        };
        optCont.appendChild(btn);
    });
}

// --- Form Validation ---
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    let valid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const nameErr = document.getElementById('nameError');
    const emailErr = document.getElementById('emailError');

    nameErr.textContent = "";
    emailErr.textContent = "";

    if (name.value.trim() === "") {
        nameErr.textContent = "Name cannot be blank.";
        valid = false;
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
        emailErr.textContent = "Please enter a valid email (must have @ and .)";
        valid = false;
    }

    if (valid) alert("Message sent! We will get back to you soon.");
});

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
    loadQuiz();
    document.getElementById('knowMoreBtn').onclick = () => alert("Welcome to Waleefi community!");
});