const appData = {
  algebra: {
    title: "Mathematics Part I (Algebra) - SSC Model Paper",
    paper: [
      {
        q: "Q.1 (2 Marks) Solve the quadratic equation: x² - 5x + 6 = 0",
        a: "Factorizing: (x - 2)(x - 3) = 0. Therefore, x = 2 or x = 3."
      },
      {
        q: "Q.2 (2 Marks) Find the 10th term of the AP: 2, 5, 8, 11, ...",
        a: "Here a = 2, d = 3. Using tn = a + (n - 1)d => t10 = 2 + 9(3) = 29."
      }
    ],
    mcqs: [
      {
        q: "For simultaneous equations in x and y, if Dx = 49, Dy = -63, D = 7, then x = ?",
        options: ["7", "-7", "9", "-9"],
        ans: 0
      },
      {
        q: "Which of the following is NOT a quadratic equation?",
        options: ["x² + 4x = 11", "x² = 4x", "5x² = 90", "2x - x² = x² + 5"],
        ans: 3
      }
    ]
  },
  science1: {
    title: "Science & Technology Part I - SSC Model Paper",
    paper: [
      {
        q: "Q.1 (2 Marks) State Kepler's First Law of Planetary Motion.",
        a: "The orbit of a planet is an ellipse with the Sun at one of the foci."
      },
      {
        q: "Q.2 (2 Marks) Define Escape Velocity.",
        a: "The minimum initial velocity required by a body to escape from the gravitational pull of a planet is called escape velocity (11.2 km/s for Earth)."
      }
    ],
    mcqs: [
      {
        q: "The SI unit of gravitational constant (G) is:",
        options: ["N·m²/kg²", "N/m²", "m/s²", "kg·m/s"],
        ans: 0
      },
      {
        q: "Which lens is used to correct Myopia (nearsightedness)?",
        options: ["Convex lens", "Concave lens", "Bifocal lens", "Cylindrical lens"],
        ans: 1
      }
    ]
  },
  history: {
    title: "History & Political Science - SSC Model Paper",
    paper: [
      {
        q: "Q.1 (2 Marks) What is Historiography?",
        a: "The writing of critical historical narrative based on verified historical sources is known as historiography."
      },
      {
        q: "Q.2 (2 Marks) State the main function of the Election Commission of India.",
        a: "To conduct free, fair, and impartial elections to Parliament, State Legislatures, and the offices of President and Vice President."
      }
    ],
    mcqs: [
      {
        q: "Who wrote the book 'Discourse on the Method'?",
        options: ["Karl Marx", "René Descartes", "Voltaire", "Georg Hegel"],
        ans: 1
      },
      {
        q: "The essence of democracy is:",
        options: ["Universal adult franchise", "Decentralization of power", "Policy of reservation", "Judicial decisions"],
        ans: 1
      }
    ]
  }
};

const subjectSelect = document.getElementById("subjectSelect");
const paperModeBtn = document.getElementById("paperModeBtn");
const mcqModeBtn = document.getElementById("mcqModeBtn");
const paperSection = document.getElementById("paperSection");
const mcqSection = document.getElementById("mcqSection");
const paperTitle = document.getElementById("paperTitle");
const mcqTitle = document.getElementById("mcqTitle");
const paperContainer = document.getElementById("paperContainer");
const mcqContainer = document.getElementById("mcqContainer");
const toggleAllAnswersBtn = document.getElementById("toggleAllAnswersBtn");
const submitMcqBtn = document.getElementById("submitMcqBtn");
const scoreBadge = document.getElementById("scoreBadge");

let showAll = false;

function renderSubject() {
  const key = subjectSelect.value;
  const data = appData[key];
  showAll = false;
  toggleAllAnswersBtn.textContent = "Show All Answers";

  // Render Paper
  paperTitle.textContent = data.title;
  paperContainer.innerHTML = data.paper
    .map(
      (item, i) => `
      <div class="question-box">
        <p><strong>${item.q}</strong></p>
        <button class="secondary-btn" style="margin-top:8px;" onclick="toggleAnswer(${i})">Show/Hide Answer</button>
        <div id="ans-${i}" class="answer-box hidden">${item.a}</div>
      </div>`
    )
    .join("");

  // Render MCQs
  mcqTitle.textContent = `${data.title} — MCQs`;
  scoreBadge.textContent = `Score: 0 / ${data.mcqs.length}`;
  mcqContainer.innerHTML = data.mcqs
    .map(
      (item, i) => `
      <div class="question-box" id="mcq-box-${i}">
        <p><strong>Q.${i + 1} ${item.q}</strong></p>
        ${item.options
          .map(
            (opt, j) => `
          <label class="option-label">
            <input type="radio" name="mcq-${i}" value="${j}" /> ${opt}
          </label>`
          )
          .join("")}
        <p id="mcq-feedback-${i}" style="margin-top:8px; font-weight:600;"></p>
      </div>`
    )
    .join("");
}

function toggleAnswer(index) {
  const box = document.getElementById(`ans-${index}`);
  box.classList.toggle("hidden");
}

toggleAllAnswersBtn.addEventListener("click", () => {
  showAll = !showAll;
  const boxes = document.querySelectorAll(".answer-box");
  boxes.forEach((box) => box.classList.toggle("hidden", !showAll));
  toggleAllAnswersBtn.textContent = showAll ? "Hide All Answers" : "Show All Answers";
});

submitMcqBtn.addEventListener("click", () => {
  const key = subjectSelect.value;
  const mcqs = appData[key].mcqs;
  let score = 0;

  mcqs.forEach((item, i) => {
    const selected = document.querySelector(`input[name="mcq-${i}"]:checked`);
    const feedback = document.getElementById(`mcq-feedback-${i}`);
    if (!selected) {
      feedback.textContent = "Not answered.";
      feedback.style.color = "#b45309";
    } else if (parseInt(selected.value) === item.ans) {
      score++;
      feedback.textContent = "Correct!";
      feedback.style.color = "#15803d";
    } else {
      feedback.textContent = `Wrong! Correct answer: ${item.options[item.ans]}`;
      feedback.style.color = "#b91c1c";
    }
  });

  scoreBadge.textContent = `Score: ${score} / ${mcqs.length}`;
});

paperModeBtn.addEventListener("click", () => {
  paperModeBtn.classList.add("active");
  mcqModeBtn.classList.remove("active");
  paperSection.classList.remove("hidden");
  mcqSection.classList.add("hidden");
});

mcqModeBtn.addEventListener("click", () => {
  mcqModeBtn.classList.add("active");
  paperModeBtn.classList.remove("active");
  mcqSection.classList.remove("hidden");
  paperSection.classList.add("hidden");
});

subjectSelect.addEventListener("change", renderSubject);

// Initial load
renderSubject();