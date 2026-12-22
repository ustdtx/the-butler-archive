const theories = [
  ["Gender performativity", "Gender is produced through repeated stylised acts over time rather than expressing a fixed inner essence."],
  ["Sex and body materialisation", "Sexed bodies are formed through norms that determine which bodies become socially intelligible."],
  ["Power and subject formation", "Subjects are formed through norms, attachments and subordination."],
  ["Heteronormativity", "A norm that treats heterosexuality as the default organising principle of social life."],
  ["Precarity and grievability", "Unequal exposure to harm shapes whose life and loss can be publicly recognised."],
  ["Performative assembly", "Bodies gathered in public can act politically through speech, presence and physical relation."],
  ["Ethics of nonviolence", "Nonviolence is both an ethical demand and a difficult political practice under unequal conditions."]
];

const theoryGrid = document.querySelector("#theory-grid");
if (theoryGrid) {
  theoryGrid.innerHTML = theories.map(([title, text], index) => `
    <article class="theory-card">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <div><h3>${title}</h3><p>${text}</p></div>
    </article>
  `).join("");
}

function showPage(pageId) {
  const target = document.querySelector(`[data-page="${pageId}"]`);
  if (!target) return;

  document.querySelectorAll(".page-view").forEach(section => {
    section.hidden = section !== target;
  });
  document.querySelectorAll("#primary-nav button").forEach(button => {
    button.classList.toggle("active", button.dataset.pageTarget === pageId);
  });

  document.querySelector("#primary-nav")?.classList.remove("open");
  document.querySelector(".menu-button")?.setAttribute("aria-expanded", "false");
  history.replaceState(null, "", `#${pageId}`);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll("[data-page-target]").forEach(button => {
  button.addEventListener("click", () => showPage(button.dataset.pageTarget));
});

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector("#primary-nav");
menuButton?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

const initialPage = location.hash.slice(1);
showPage(document.querySelector(`[data-page="${initialPage}"]`) ? initialPage : "home");

const quizForm = document.querySelector("#quiz-form");
quizForm?.addEventListener("submit", event => {
  event.preventDefault();
  const answers = { q1: "b", q2: "a", q3: "b" };
  let score = 0;
  Object.entries(answers).forEach(([name, answer]) => {
    if (quizForm.elements[name].value === answer) score += 1;
  });
  document.querySelector("#quiz-result").textContent =
    score === 3 ? "Correct: 3 of 3." : `You scored ${score} of 3. Review the concept cards and try again.`;
});

const reflectionFields = document.querySelectorAll("[data-reflection]");
reflectionFields.forEach(field => {
  const key = `butler-archive-${field.id}`;
  field.value = localStorage.getItem(key) || "";
  field.addEventListener("input", () => {
    localStorage.setItem(key, field.value);
    document.querySelector("#save-status").textContent = "Your notes are saved in this browser.";
  });
});

document.querySelector("#clear-notes")?.addEventListener("click", () => {
  reflectionFields.forEach(field => {
    field.value = "";
    localStorage.removeItem(`butler-archive-${field.id}`);
  });
  document.querySelector("#save-status").textContent = "Notes cleared.";
});
