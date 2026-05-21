const FALLBACK_JOKES = [
  "I'm reading a book about anti-gravity. It's impossible to put down.",
  "Why don't skeletons fight each other? They don't have the guts.",
  "I told my wife she was drawing her eyebrows too high. She looked surprised.",
  "What do you call cheese that isn't yours? Nacho cheese.",
  "I only know 25 letters of the alphabet. I don't know y.",
  "Why did the scarecrow win an award? He was outstanding in his field.",
  "I used to hate facial hair, but then it grew on me.",
  "I don't trust stairs. They're always up to something.",
  "What's brown and sticky? A stick.",
  "Did you hear about the mathematician who's afraid of negative numbers? He'll stop at nothing to avoid them.",
  "I'm on a seafood diet. I see food and I eat it.",
  "Why don't eggs tell jokes? They'd crack each other up.",
  "I would tell you a construction joke, but I'm still working on it.",
  "What do you call a fake noodle? An impasta.",
  "Parallel lines have so much in common. It's a shame they'll never meet.",
];

const jokeEl = document.getElementById("joke-text");
const jokeBox = document.querySelector(".joke");
const newJokeBtn = document.getElementById("new-joke");
const copyBtn = document.getElementById("copy");
const statusEl = document.getElementById("status");

let lastJoke = "";

function pickFallback() {
  let pick;
  do {
    pick = FALLBACK_JOKES[Math.floor(Math.random() * FALLBACK_JOKES.length)];
  } while (pick === lastJoke && FALLBACK_JOKES.length > 1);
  return pick;
}

async function fetchJoke() {
  const res = await fetch("https://icanhazdadjoke.com/", {
    headers: { Accept: "application/json" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!data.joke) throw new Error("Malformed response");
  return data.joke;
}

async function showJoke() {
  newJokeBtn.disabled = true;
  jokeBox.classList.add("loading");
  statusEl.textContent = "";

  let joke;
  try {
    joke = await fetchJoke();
  } catch (err) {
    joke = pickFallback();
    statusEl.textContent = "Offline — serving a classic.";
  }

  lastJoke = joke;
  jokeEl.textContent = joke;
  jokeBox.classList.remove("loading");
  newJokeBtn.disabled = false;
}

async function copyJoke() {
  if (!lastJoke) return;
  try {
    await navigator.clipboard.writeText(lastJoke);
    statusEl.textContent = "Copied!";
  } catch {
    statusEl.textContent = "Couldn't copy. Select and copy manually.";
  }
  setTimeout(() => {
    if (statusEl.textContent === "Copied!") statusEl.textContent = "";
  }, 1500);
}

newJokeBtn.addEventListener("click", showJoke);
copyBtn.addEventListener("click", copyJoke);

showJoke();
