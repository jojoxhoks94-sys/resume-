// A2: Variables
const ownerName = "Jordan Hooks";
const messageLimit = 1000;

// A3: Function
function getGreeting(hour) {
  if (hour < 5) return "Burning the midnight oil";
  else if (hour < 12) return "Good morning";
  else if (hour < 17) return "Good afternoon";
  else if (hour < 21) return "Good evening";
  else return "Winding down for the night";
}

// A3: Call the function with two different values and log the results.
console.log(getGreeting(9));
console.log(getGreeting(22));

// A4: Finding elements
const pageHeader = document.querySelector(".site-header");
const projectCards = document.querySelectorAll(".project-card");
const contactMessage = document.querySelector("#message");
console.log("A4 header:", pageHeader);
console.log("A4 project cards:", projectCards);
console.log("A4 message box:", contactMessage);

// A5: First event
const siteFooter = document.querySelector("#site-footer");
siteFooter.addEventListener("click", () => console.log("You clicked the portfolio footer."));

// B1: Time-based greeting
document.querySelector("#time-greeting").textContent =
  `${getGreeting(new Date().getHours())}, ${ownerName}! Thanks for visiting my portfolio.`;

// B2: Dark mode button
const themeButton = document.querySelector("#theme-toggle");
function updateThemeButton() {
  themeButton.textContent = document.body.classList.contains("dark")
    ? "Switch to Light Mode" : "Switch to Dark Mode";
}
themeButton.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
  updateThemeButton();
});

// B3: Clickable cards that reveal details
const cards = document.querySelectorAll(".project-card");
cards.forEach(card => {
  const details = card.querySelector(".card-extra");
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-expanded", "false");

  function toggleCard() {
    // C4: One card at a time
    const shouldOpen = !card.classList.contains("active");
    if (shouldOpen) {
      cards.forEach(other => {
        other.classList.remove("active");
        other.setAttribute("aria-expanded", "false");
        const otherDetails = other.querySelector(".card-extra");
        if (otherDetails) otherDetails.hidden = true;
      });
    }
    card.classList.toggle("active", shouldOpen);
    details.hidden = !shouldOpen;
    card.setAttribute("aria-expanded", String(shouldOpen));
  }
  card.addEventListener("click", toggleCard);
  card.addEventListener("keydown", event => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      toggleCard();
    }
  });
});

// B4: A list visitors can add to
const goalInput = document.querySelector("#goal-input");
const goalList = document.querySelector("#goal-list");
const goalFeedback = document.querySelector("#goal-feedback");

function addGoal() {
  const value = goalInput.value.trim();
  if (value === "") {
    goalFeedback.textContent = "Please enter a goal before adding it.";
    goalInput.focus();
    return;
  }

  // C3: No duplicates
  for (const item of goalList.querySelectorAll("li")) {
    if (item.dataset.goal.toLowerCase() === value.toLowerCase()) {
      goalFeedback.textContent = "That goal is already on your list.";
      goalInput.focus();
      return;
    }
  }

  const li = document.createElement("li");
  li.dataset.goal = value;
  const label = document.createElement("span");
  label.textContent = value;
  const remove = document.createElement("button");
  remove.type = "button";
  remove.textContent = "Remove";
  remove.className = "remove-goal";
  remove.addEventListener("click", () => li.remove());
  li.appendChild(label);
  li.appendChild(remove);
  goalList.appendChild(li);
  goalInput.value = "";
  goalFeedback.textContent = "Goal added!";
  goalInput.focus();
}
document.querySelector("#add-goal").addEventListener("click", addGoal);
goalInput.addEventListener("keydown", event => {
  if (event.key === "Enter") {
    event.preventDefault();
    addGoal();
  }
});

// C2: Like counter
let likes = 0;
document.querySelector("#like-button").addEventListener("click", () => {
  likes++;
  document.querySelector("#like-count").textContent = `Likes: ${likes}`;
});

// B5: Live character counter
const messageBox = document.querySelector("#message");
const characterCount = document.querySelector("#character-count");
function updateCharacterCount() {
  const count = messageBox.value.length;
  characterCount.textContent = `${count} / ${messageLimit} characters`;
  if (count >= messageLimit - 100) characterCount.classList.add("near-limit");
  else characterCount.classList.remove("near-limit");
}
messageBox.addEventListener("input", updateCharacterCount);
updateCharacterCount();

// B6: Contact form with a thank-you message
const contactForm = document.querySelector("#contact-form");
const formStatus = document.querySelector("#form-status");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  const visitor = document.querySelector("#full-name").value.trim();
  const reason = document.querySelector("#contact-reason").selectedOptions[0].textContent;
  formStatus.textContent = `Thank you, ${visitor}! Your message about "${reason}" passed the form checks. This demo does not send or save messages.`;
  contactForm.reset();
  updateCharacterCount();
});

// C1: Back-to-top button
const backToTop = document.querySelector("#back-to-top");
window.addEventListener("scroll", () => {
  backToTop.classList.toggle("visible", window.scrollY > 350);
});
backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// C5: Remember dark mode
if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark");
updateThemeButton();
