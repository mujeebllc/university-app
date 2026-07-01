const programs = [
  {
    university: "University of Manchester",
    country: "United Kingdom",
    city: "Manchester",
    program: "MSc Advanced Computer Science",
    level: "master",
    subjects: ["computer science", "software engineering", "artificial intelligence"],
    tuition: 35000,
    currency: "GBP",
    minGpa: 70,
    englishType: "ielts",
    minEnglish: 6.5,
    deadline: "2026-07-26",
    intake: "September 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose", "Recommendation letters"],
    email: "study@manchester.ac.uk",
    url: "https://www.manchester.ac.uk/study/masters/courses/",
  },
  {
    university: "University of Leeds",
    country: "United Kingdom",
    city: "Leeds",
    program: "MSc Data Science and Analytics",
    level: "master",
    subjects: ["data science", "computer science", "artificial intelligence"],
    tuition: 31750,
    currency: "GBP",
    minGpa: 65,
    englishType: "ielts",
    minEnglish: 6.5,
    deadline: "2026-08-15",
    intake: "September 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose"],
    email: "study@leeds.ac.uk",
    url: "https://courses.leeds.ac.uk/",
  },
  {
    university: "University of Glasgow",
    country: "United Kingdom",
    city: "Glasgow",
    program: "MSc Software Development",
    level: "master",
    subjects: ["software engineering", "computer science"],
    tuition: 30240,
    currency: "GBP",
    minGpa: 60,
    englishType: "ielts",
    minEnglish: 6.5,
    deadline: "2026-07-31",
    intake: "September 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose"],
    email: "student.recruitment@glasgow.ac.uk",
    url: "https://www.gla.ac.uk/postgraduate/",
  },
  {
    university: "University of Hertfordshire",
    country: "United Kingdom",
    city: "Hatfield",
    program: "MSc Cyber Security",
    level: "master",
    subjects: ["cybersecurity", "computer science"],
    tuition: 17950,
    currency: "GBP",
    minGpa: 55,
    englishType: "ielts",
    minEnglish: 6,
    deadline: "2026-08-30",
    intake: "September 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose"],
    email: "international@herts.ac.uk",
    url: "https://www.herts.ac.uk/courses",
  },
  {
    university: "Technical University of Munich",
    country: "Germany",
    city: "Munich",
    program: "MSc Data Engineering and Analytics",
    level: "master",
    subjects: ["data science", "computer science", "artificial intelligence"],
    tuition: 6000,
    currency: "EUR",
    minGpa: 75,
    englishType: "ielts",
    minEnglish: 6.5,
    deadline: "2026-05-31",
    intake: "Winter 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose"],
    email: "studium@tum.de",
    url: "https://www.tum.de/en/studies/degree-programs",
  },
  {
    university: "RWTH Aachen University",
    country: "Germany",
    city: "Aachen",
    program: "MSc Software Systems Engineering",
    level: "master",
    subjects: ["software engineering", "computer science"],
    tuition: 0,
    currency: "EUR",
    minGpa: 70,
    englishType: "ielts",
    minEnglish: 6.5,
    deadline: "2026-03-01",
    intake: "Winter 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose", "Recommendation letters"],
    email: "international@rwth-aachen.de",
    url: "https://www.rwth-aachen.de/",
  },
  {
    university: "Saarland University",
    country: "Germany",
    city: "Saarbrucken",
    program: "MSc Cybersecurity",
    level: "master",
    subjects: ["cybersecurity", "computer science"],
    tuition: 0,
    currency: "EUR",
    minGpa: 65,
    englishType: "ielts",
    minEnglish: 6.5,
    deadline: "2026-05-15",
    intake: "Winter 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose", "Recommendation letters"],
    email: "studium@uni-saarland.de",
    url: "https://www.uni-saarland.de/en/study.html",
  },
  {
    university: "University of Passau",
    country: "Germany",
    city: "Passau",
    program: "MSc Computer Science",
    level: "master",
    subjects: ["computer science", "software engineering"],
    tuition: 0,
    currency: "EUR",
    minGpa: 60,
    englishType: "ielts",
    minEnglish: 6,
    deadline: "2026-06-30",
    intake: "Winter 2026",
    docs: ["Passport", "Transcript", "CV", "English test report", "Statement of purpose"],
    email: "studienberatung@uni-passau.de",
    url: "https://www.uni-passau.de/en/study/",
  },
];

const exchangeToUserBudget = {
  GBP: 1,
  EUR: 0.86,
};

const form = document.querySelector("#profileForm");
const programList = document.querySelector("#programList");
const summary = document.querySelector("#matchSummary");
const docsPanel = document.querySelector("#documentChecklist");
const emailDraft = document.querySelector("#emailDraft");
const copyEmailButton = document.querySelector("#copyEmailButton");
const approvalCheck = document.querySelector("#approvalCheck");
const resetButton = document.querySelector("#resetButton");
const filters = document.querySelectorAll(".filter");

let currentMatches = [];
let selectedProgram = null;
let activeFilter = "all";

function getProfile() {
  const formData = new FormData(form);
  return {
    studentName: formData.get("studentName") || "Student",
    qualification: formData.get("qualification"),
    gpa: Number(formData.get("gpa") || 0),
    englishType: formData.get("englishType"),
    englishScore: Number(formData.get("englishScore") || 0),
    degreeLevel: formData.get("degreeLevel"),
    subject: formData.get("subject"),
    budget: Number(formData.get("budget") || 0),
    country: formData.get("country"),
    docs: formData.getAll("docs"),
  };
}

function scoreProgram(program, profile) {
  let score = 0;
  const reasons = [];
  const risks = [];

  if (program.level === profile.degreeLevel) {
    score += 18;
    reasons.push("Degree level matches your target.");
  } else {
    risks.push("Degree level does not match your selected target.");
  }

  if (program.subjects.includes(profile.subject)) {
    score += 24;
    reasons.push("Subject area matches your interest.");
  } else if (program.subjects.some((subject) => subject.includes("computer science"))) {
    score += 10;
    risks.push("Related tech program, but not your exact subject preference.");
  }

  if (profile.country === "any" || profile.country === program.country) {
    score += 10;
  } else {
    risks.push("Country does not match your preference.");
  }

  const gpaGap = profile.gpa - program.minGpa;
  if (gpaGap >= 5) {
    score += 20;
    reasons.push("Academic score is comfortably above the listed requirement.");
  } else if (gpaGap >= 0) {
    score += 14;
    reasons.push("Academic score meets the listed requirement.");
  } else if (gpaGap >= -5) {
    score += 6;
    risks.push("Academic score is slightly below the listed requirement.");
  } else {
    risks.push("Academic score is below the listed requirement.");
  }

  if (profile.englishType === "none") {
    risks.push("English test is still missing.");
  } else if (profile.englishScore >= program.minEnglish) {
    score += 14;
    reasons.push("English score meets the listed requirement.");
  } else {
    score += 4;
    risks.push("English score is below the listed requirement.");
  }

  const tuitionInBudgetCurrency = Math.round(program.tuition * (exchangeToUserBudget[program.currency] || 1));
  if (tuitionInBudgetCurrency === 0 || tuitionInBudgetCurrency <= profile.budget) {
    score += 10;
    reasons.push("Tuition appears within your annual budget.");
  } else if (tuitionInBudgetCurrency <= profile.budget * 1.25) {
    score += 5;
    risks.push("Tuition is a little above your budget.");
  } else {
    risks.push("Tuition is above your selected budget.");
  }

  const missingDocs = program.docs.filter((doc) => !profile.docs.includes(doc));
  if (missingDocs.length === 0) {
    score += 4;
    reasons.push("Your current document set covers the listed checklist.");
  } else if (missingDocs.length <= 2) {
    score += 2;
    risks.push(`Missing documents: ${missingDocs.join(", ")}.`);
  } else {
    risks.push(`Several required documents are missing: ${missingDocs.join(", ")}.`);
  }

  const category = score >= 82 ? "Strong match" : score >= 62 ? "Possible match" : score >= 42 ? "Risky match" : "Not recommended yet";
  return { ...program, score: Math.min(score, 100), category, reasons, risks, missingDocs };
}

function formatMoney(program) {
  if (program.tuition === 0) return "No tuition listed";
  return `${program.currency} ${program.tuition.toLocaleString()}`;
}

function renderSummary(matches) {
  const strong = matches.filter((match) => match.category === "Strong match").length;
  const possible = matches.filter((match) => match.category === "Possible match").length;
  const germany = matches.filter((match) => match.country === "Germany").length;
  const uk = matches.filter((match) => match.country === "United Kingdom").length;

  summary.innerHTML = [
    ["Programs", matches.length],
    ["Strong matches", strong],
    ["Possible matches", possible],
    ["UK / Germany", `${uk} / ${germany}`],
  ]
    .map(([label, value]) => `<div class="summary-item"><strong>${value}</strong><span>${label}</span></div>`)
    .join("");
}

function tagClass(category) {
  if (category === "Strong match") return "";
  if (category === "Possible match") return "warn";
  return "risk";
}

function renderPrograms() {
  const visibleMatches = currentMatches.filter((match) => activeFilter === "all" || match.country === activeFilter);
  renderSummary(visibleMatches);

  programList.innerHTML = visibleMatches
    .map((match, index) => {
      const isSelected = selectedProgram && selectedProgram.university === match.university && selectedProgram.program === match.program;
      const reasons = [...match.reasons.slice(0, 2), ...match.risks.slice(0, 2)];
      return `
        <article class="program-card ${isSelected ? "selected" : ""}">
          <div>
            <div class="program-title">
              <h3>${match.program}</h3>
              <span class="tag ${tagClass(match.category)}">${match.category}</span>
            </div>
            <div class="program-meta">
              ${match.university} - ${match.city}, ${match.country}<br>
              ${formatMoney(match)} per year - ${match.intake} - Deadline: ${match.deadline}
            </div>
            <ul class="reason-list">
              ${reasons.map((reason) => `<li>${reason}</li>`).join("")}
            </ul>
          </div>
          <div>
            <div class="score" style="--score: ${match.score}%"><span>${match.score}</span></div>
            <button class="primary-button select-program" type="button" data-index="${index}">Select</button>
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll(".select-program").forEach((button) => {
    button.addEventListener("click", () => {
      selectedProgram = visibleMatches[Number(button.dataset.index)];
      approvalCheck.checked = false;
      renderPrograms();
      renderDocuments();
      renderEmail();
      document.querySelector("#documents").scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });
}

function renderDocuments() {
  const profile = getProfile();
  if (!selectedProgram) {
    docsPanel.innerHTML = "<p class=\"program-meta\">Select a program to see the document checklist.</p>";
    return;
  }

  docsPanel.innerHTML = selectedProgram.docs
    .map((doc) => {
      const hasDoc = profile.docs.includes(doc);
      return `
        <div class="doc-row">
          <span>${doc}</span>
          <span class="status ${hasDoc ? "" : "missing"}">${hasDoc ? "Ready" : "Missing"}</span>
        </div>
      `;
    })
    .join("");
}

function renderEmail() {
  const profile = getProfile();
  if (!selectedProgram) {
    emailDraft.value = "Select a program to generate an admissions email draft.";
    return;
  }

  const missing = selectedProgram.missingDocs.length ? selectedProgram.missingDocs.join(", ") : "none at the moment";
  emailDraft.value = `Subject: Eligibility question for ${selectedProgram.program}

Dear Admissions Team,

My name is ${profile.studentName}. I am interested in applying for ${selectedProgram.program} at ${selectedProgram.university} for the ${selectedProgram.intake} intake.

My current academic score is ${profile.gpa}, and my English test status is ${profile.englishType === "none" ? "not completed yet" : `${profile.englishType.toUpperCase()} ${profile.englishScore}`}. Could you please confirm whether my profile is suitable for this program and whether there are any additional requirements for international applicants?

The documents I may still need to prepare are: ${missing}.

Thank you for your guidance.

Kind regards,
${profile.studentName}`;
}

function runMatch(event) {
  if (event) event.preventDefault();
  const profile = getProfile();
  currentMatches = programs
    .map((program) => scoreProgram(program, profile))
    .sort((a, b) => b.score - a.score);
  selectedProgram = currentMatches[0] || null;
  approvalCheck.checked = false;
  renderPrograms();
  renderDocuments();
  renderEmail();
}

form.addEventListener("submit", runMatch);
form.addEventListener("change", () => {
  if (currentMatches.length) runMatch();
});

filters.forEach((button) => {
  button.addEventListener("click", () => {
    filters.forEach((filter) => filter.classList.remove("active"));
    button.classList.add("active");
    activeFilter = button.dataset.filter;
    renderPrograms();
  });
});

copyEmailButton.addEventListener("click", async () => {
  if (!approvalCheck.checked) {
    copyEmailButton.textContent = "Review first";
    setTimeout(() => (copyEmailButton.textContent = "Copy"), 1400);
    return;
  }

  await navigator.clipboard.writeText(emailDraft.value);
  copyEmailButton.textContent = "Copied";
  setTimeout(() => (copyEmailButton.textContent = "Copy"), 1400);
});

resetButton.addEventListener("click", () => {
  form.reset();
  currentMatches = [];
  selectedProgram = null;
  approvalCheck.checked = false;
  programList.innerHTML = "";
  summary.innerHTML = "";
  renderDocuments();
  renderEmail();
});

runMatch();
