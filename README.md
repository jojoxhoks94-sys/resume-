# Jordan Hooks — JavaScript Portfolio Assignment

## Part B components
- **B1 — Time-based greeting:** The header displays a greeting based on the time of day and includes my name.
- **B2 — Dark mode:** The theme button toggles the body's `dark` class; CSS supplies the dark colors and the choice is remembered.
- **B3 — Clickable cards:** The four project cards reveal extra details about my portfolio, game-development interests, coursework, and future goals.
- **B4 — Add-to-list:** Visitors can add and remove learning goals; blank and duplicate entries are rejected.
- **B5 — Character counter:** The contact-message counter updates while typing and warns at 900 of the 1,000-character limit.
- **B6 — Contact form:** A valid submission displays a personalized thank-you message including the selected reason, then resets the form and counter.

## Part C challenges completed
- **C1:** Back-to-top button appears after scrolling and smoothly returns to the top.
- **C2:** Like counter increases with each click.
- **C3:** Duplicate learning goals are rejected without regard to capitalization.
- **C4:** Opening one project card closes any other open card.
- **C5:** Dark mode preference is stored in localStorage.

## Part A practice
- **A2:** Variables store the portfolio owner's name and message character limit.
- **A3:** `getGreeting()` is called with two different hour values and both results are logged.
- **A4:** Three selectors find the header, project cards, and contact message field.
- **A5:** Clicking the footer logs a message to the Console.

## Testing and notes
Open Developer Tools → Console to see the A3/A4/A5 output. Try an invalid email or leave a required field blank to test built-in browser validation. The form is a demonstration only; it does not send or store messages.

The HTML expects `images/profile.jpg`. Add your profile picture in an `images` folder with that exact filename.

## GitHub
Keep `index.html`, `style.css`, `script.js`, `README.md`, and the `images` folder in the repository's top-level project directory. Enable GitHub Pages if a live link is required.
