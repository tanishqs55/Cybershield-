// mobile menu
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("show");
});

// close menu when clicking a link
const links = navMenu.querySelectorAll("a");
for (let i = 0; i < links.length; i++) {
  links[i].addEventListener("click", function () {
    navMenu.classList.remove("show");
  });
}

// checklist progress
const checks = document.querySelectorAll(".chk");
const bar = document.getElementById("bar");
const pct = document.getElementById("pct");
const note = document.getElementById("note");

function updateProgress() {
  let done = 0;
  for (let i = 0; i < checks.length; i++) {
    if (checks[i].checked) done++;
  }

  let percent = Math.round((done / checks.length) * 100);
  bar.style.width = percent + "%";
  pct.textContent = percent + "%";

  if (percent === 0) {
    note.textContent = "Start checking items to build your baseline.";
  } else if (percent < 50) {
    note.textContent = "Good start. Keep going with the important ones.";
  } else if (percent < 100) {
    note.textContent = "Nice progress. Almost there.";
  } else {
    note.textContent = "All done. Review this list every few months.";
  }
}

for (let i = 0; i < checks.length; i++) {
  checks[i].addEventListener("change", updateProgress);
}

updateProgress();

// quiz data
const questions = [
  {
    q: "You get an urgent email from “IT Support” asking you to verify your account. The display name looks fine but the real address is support@company-secure-login.net. What should you do?",
    opts: [
      "Click the link and log in fast so the account doesn’t lock",
      "Reply with your username so they can check",
      "Ignore the link, open the real IT portal yourself, and report the message",
      "Forward it to coworkers to ask if they got the same one"
    ],
    ans: 2,
    why: "Real IT almost never asks you to click a link from a random email. Go to the official portal yourself and report it."
  },
  {
    q: "What’s the best way to protect against credential stuffing and password reuse?",
    opts: [
      "Same complex password everywhere, just change it every month",
      "Unique long password per account in a password manager + MFA",
      "Write passwords in a notebook on your desk",
      "Only use browser-saved passwords and SMS codes"
    ],
    ans: 1,
    why: "Unique passwords stop one breach from opening everything else. Password manager makes that doable, MFA adds another layer."
  },
  {
    q: "Why bother with full-disk encryption on laptops and phones?",
    opts: [
      "Makes the device faster and saves battery",
      "Stops malware from installing",
      "Protects data if the device is lost or stolen while locked",
      "Blocks all phishing emails"
    ],
    ans: 2,
    why: "Encryption protects the files when someone has physical access. It doesn’t stop remote attacks by itself."
  },
  {
    q: "An MFA push shows up on your phone but you weren’t logging in anywhere. What do you do?",
    opts: [
      "Approve it, maybe it’s delayed",
      "Deny it and change the password for that account",
      "Ignore it",
      "Delete the authenticator app"
    ],
    ans: 1,
    why: "Unexpected MFA prompts usually mean someone already has your password. Reject it and change the password."
  },
  {
    q: "When is it actually safe to type a password or card details on a site?",
    opts: [
      "When the page looks familiar and has the company logo",
      "Only when the address bar shows https and the domain matches exactly",
      "As long as there’s a padlock, the domain spelling doesn’t matter",
      "Any site that came from a Google search"
    ],
    ans: 1,
    why: "HTTPS just encrypts the connection. Attackers can still buy look-alike domains that also use HTTPS. Always check the domain."
  }
];

let current = 0;
let score = 0;
let locked = false;

const qText = document.getElementById("qText");
const optionsDiv = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextBtn = document.getElementById("nextBtn");
const qNum = document.getElementById("qNum");
const dots = document.getElementById("dots");
const quizMain = document.getElementById("quizMain");
const result = document.getElementById("result");
const scoreEl = document.getElementById("score");
const msg = document.getElementById("msg");
const restartBtn = document.getElementById("restartBtn");

function makeDots() {
  dots.innerHTML = "";
  for (let i = 0; i < questions.length; i++) {
    let d = document.createElement("span");
    if (i === current) d.classList.add("on");
    else if (i < current) d.classList.add("done");
    dots.appendChild(d);
  }
}

function showQ() {
  locked = false;
  let item = questions[current];

  qNum.textContent = "Question " + (current + 1) + " of " + questions.length;
  qText.textContent = item.q;
  feedback.style.display = "none";
  feedback.className = "feedback";
  nextBtn.style.display = "none";

  makeDots();
  optionsDiv.innerHTML = "";

  for (let i = 0; i < item.opts.length; i++) {
    let b = document.createElement("button");
    b.className = "opt";
    b.textContent = item.opts[i];
    b.onclick = function () {
      pick(i);
    };
    optionsDiv.appendChild(b);
  }
}

function pick(choice) {
  if (locked) return;
  locked = true;

  let item = questions[current];
  let btns = optionsDiv.querySelectorAll(".opt");

  for (let i = 0; i < btns.length; i++) {
    btns[i].disabled = true;
    if (i === item.ans) btns[i].classList.add("right");
    else if (i === choice) btns[i].classList.add("wrong");
  }

  if (choice === item.ans) {
    score++;
    feedback.className = "feedback good";
    feedback.textContent = "Correct. " + item.why;
  } else {
    feedback.className = "feedback bad";
    feedback.textContent = "Not quite. " + item.why;
  }

  feedback.style.display = "block";
  nextBtn.style.display = "inline-flex";
  nextBtn.textContent = current === questions.length - 1 ? "See Results" : "Next Question";
}

nextBtn.addEventListener("click", function () {
  if (current < questions.length - 1) {
    current++;
    showQ();
  } else {
    showResult();
  }
});

function showResult() {
  quizMain.style.display = "none";
  result.style.display = "block";
  scoreEl.textContent = score + " / " + questions.length;

  if (score === questions.length) {
    msg.textContent = "Perfect score. You handled every scenario right.";
  } else if (score >= 3) {
    msg.textContent = "Pretty solid. Check the ones you missed and tighten those habits.";
  } else {
    msg.textContent = "A few gaps showed up. Go back to the learning section and try again.";
  }
}

restartBtn.addEventListener("click", function () {
  current = 0;
  score = 0;
  result.style.display = "none";
  quizMain.style.display = "block";
  showQ();
});

// start
showQ();