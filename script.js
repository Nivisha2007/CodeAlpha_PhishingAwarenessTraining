const examples = [
  {
    sender: "Account Support <notice@example.invalid>",
    subject: "Urgent: Your account needs attention",
    body: "Your account will be restricted today. Confirm your details immediately to avoid interruption.",
    warning: "Urgent language, an unfamiliar sender and a request to confirm account details."
  },
  {
    sender: "Rewards Desk <winner@example.invalid>",
    subject: "Congratulations! You have won a prize",
    body: "You have been selected for a surprise reward. Provide personal information to claim it now.",
    warning: "Unexpected prize claims, pressure to respond and requests for personal information."
  },
  {
    sender: "Unknown Sender <files@example.invalid>",
    subject: "Please open this document",
    body: "Please open the unexpected attachment and enable its content to view the important information.",
    warning: "An unexpected attachment and a request to enable active content can be dangerous."
  }
];

const tabs = document.querySelectorAll(".example-tab");
tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    tabs.forEach(item => {
      item.classList.remove("active");
      item.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");
    const item = examples[Number(tab.dataset.example)];
    document.getElementById("sender").textContent = item.sender;
    document.getElementById("subject").textContent = item.subject;
    document.getElementById("emailBody").textContent = item.body;
    document.getElementById("warningText").innerHTML = "<b>Warning signs:</b> " + item.warning;
  });
});

const questions = [
  {
    q: "You receive an unexpected email asking you to verify your password immediately. What should you do?",
    options: ["Reply with your password", "Click the link quickly", "Do not click; verify through the official website or channel", "Forward it to friends"],
    answer: 2,
    explanation: "Correct. Avoid the link and contact the organization through a trusted official channel."
  },
  {
    q: "Which can be a warning sign of a phishing message?",
    options: ["Unexpected urgency", "A request for an OTP", "An unfamiliar sender address", "All of the above"],
    answer: 3,
    explanation: "Correct. Urgency, requests for secrets and unfamiliar senders are common warning signs."
  },
  {
    q: "A message says you won a prize you never entered to win. What is the safest response?",
    options: ["Share your bank details", "Open its link", "Treat it as suspicious and verify independently", "Send your OTP"],
    answer: 2,
    explanation: "Correct. Unexpected prize messages may be designed to collect personal or financial information."
  },
  {
    q: "What should you do with an unexpected email attachment?",
    options: ["Open it immediately", "Check with the sender through a trusted channel first", "Enable macros if asked", "Download it to your phone"],
    answer: 1,
    explanation: "Correct. Verify unexpected attachments before opening them. Never enable active content just because a message asks."
  },
  {
    q: "Which practice helps protect your online accounts?",
    options: ["Reuse one password everywhere", "Share OTPs with support callers", "Use unique passwords and multi-factor authentication", "Write passwords in public places"],
    answer: 2,
    explanation: "Correct. Unique passwords and multi-factor authentication add important layers of protection."
  }
];

let currentQuestion = 0;
let score = 0;
let answered = false;

const questionText = document.getElementById("questionText");
const answerOptions = document.getElementById("answerOptions");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const progressText = document.getElementById("progressText");
const progressBar = document.getElementById("progressBar");
const questionArea = document.getElementById("questionArea");
const resultArea = document.getElementById("resultArea");

function showQuestion() {
  answered = false;
  const item = questions[currentQuestion];
  progressText.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressBar.style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
  questionText.textContent = item.q;
  feedback.textContent = "";
  answerOptions.innerHTML = "";
  nextBtn.disabled = true;
  nextBtn.textContent = currentQuestion === questions.length - 1 ? "See Result" : "Next Question";

  item.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "answer-option";
    button.textContent = option;
    button.addEventListener("click", () => selectAnswer(index));
    answerOptions.appendChild(button);
  });
}

function selectAnswer(selected) {
  if (answered) return;
  answered = true;
  const item = questions[currentQuestion];
  const buttons = answerOptions.querySelectorAll("button");
  buttons.forEach((button, index) => {
    button.disabled = true;
    if (index === item.answer) button.classList.add("correct");
    if (index === selected && selected !== item.answer) button.classList.add("incorrect");
  });
  if (selected === item.answer) {
    score++;
    feedback.textContent = "✓ " + item.explanation;
  } else {
    feedback.textContent = "Not quite. " + item.explanation;
  }
  nextBtn.disabled = false;
}

nextBtn.addEventListener("click", () => {
  if (!answered) return;
  currentQuestion++;
  if (currentQuestion < questions.length) {
    showQuestion();
  } else {
    questionArea.hidden = true;
    resultArea.hidden = false;
    document.getElementById("scoreText").textContent = `${score} / ${questions.length}`;
    document.getElementById("resultMessage").textContent =
      score === 5 ? "Excellent! You have a strong understanding of phishing awareness." :
      score >= 3 ? "Good effort! Review the safety tips and try again to improve your score." :
      "Keep learning. Review the examples and protection tips, then take the quiz again.";
    progressText.textContent = "Completed";
    progressBar.style.width = "100%";
  }
});

document.getElementById("restartBtn").addEventListener("click", () => {
  currentQuestion = 0;
  score = 0;
  resultArea.hidden = true;
  questionArea.hidden = false;
  showQuestion();
});

showQuestion();
