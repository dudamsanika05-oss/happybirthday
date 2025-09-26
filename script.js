// Section Navigation & Confetti
let currentSection = 0;
const sections = document.querySelectorAll("section");

function gotoSection(idx) {
  sections[currentSection].classList.remove("active");
  sections[currentSection].classList.add("hidden");
  currentSection = idx;
  sections[currentSection].classList.remove("hidden");
  sections[currentSection].classList.add("active");
  sections[currentSection].focus();
  if ([0, 3, 4].includes(idx)) showConfetti();
}

// Start Experience from Landing
function startExperience() {
  gotoSection(1); // Goes to message page
  showConfetti();
}

// Confetti Effect
function showConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.style.display = "block";
  const ctx = canvas.getContext('2d');
  let confetti = [];
  for (let i = 0; i < 80; i++) {
    confetti.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height - canvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * Math.PI * 2,
      color: `hsl(${Math.random()*360},80%,60%)`,
      tilt: Math.random() * 16 - 8
    });
  }
  let frame = 0;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    confetti.forEach(c => {
      ctx.beginPath();
      ctx.arc(c.x, c.y, c.r, 0, 2 * Math.PI);
      ctx.fillStyle = c.color;
      ctx.fill();
    });
    confetti.forEach(c => {
      c.y += 2 + Math.sin(frame / 12 + c.d) * 2;
      c.x += Math.sin(frame / 20 + c.d) * 2;
      c.d += 0.04;
      if (c.y > canvas.height) c.y = -10;
    });
    frame++;
    if (frame < 90) requestAnimationFrame(draw);
    else canvas.style.display = "none";
  }
  draw();
}

window.addEventListener('resize', () => {
  const canvas = document.getElementById('confetti-canvas');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});

// Bollywood Puzzle Game
const puzzleGames = [
  { movie: "DHOOM", actor: "ABHISHEK", actress: "AISHWARYA", hint: "Bike chase, heist, thriller fun!" },
  { movie: "RAAZ", actor: "BIPIN", actress: "DIYA", hint: "Horror and supernatural mystery" },
  { movie: "JAB WE MET", actor: "SHAHID", actress: "KAREENA", hint: "Romantic comedy with trains" },
  { movie: "EK THA TIGER", actor: "SALMAN", actress: "KATRINA", hint: "Spy romance action" },
  { movie: "BARFI", actor: "RANBIR", actress: "PRIYANKA", hint: "Silent comedy romance" }
];

let currentPuzzle = Math.floor(Math.random() * puzzleGames.length);

function renderPuzzle() {
  const puzzle = puzzleGames[currentPuzzle];
  document.getElementById('puzzleWord').textContent = "_ ".repeat(puzzle.actor.length).trim();
  document.getElementById('puzzleInput').value = "";
  document.getElementById('puzzleFeedback').textContent = "";
}

// Check Puzzle
function checkPuzzle() {
  const puzzle = puzzleGames[currentPuzzle];
  const input = document.getElementById('puzzleInput').value.trim().toUpperCase();
  const feedback = document.getElementById('puzzleFeedback');

  if (input.length !== puzzle.actor.length) {
    feedback.textContent = `Your guess must be ${puzzle.actor.length} letters!`;
    feedback.style.color = "#d72660";
    return;
  }

  if (input === puzzle.actor) {
    document.getElementById('puzzleWord').textContent = puzzle.actor.split('').join(' ');
    feedback.textContent = `🎉 Correct! ${puzzle.actor} is right! Actress: ${puzzle.actress}`;
    feedback.style.color = "#1b9aaa";
    showConfetti();
  } else {
    feedback.textContent = "Oops! Try again or tap Hint!";
    feedback.style.color = "#d72660";
  }
}

// Hint Button
function showHint() {
  const puzzle = puzzleGames[currentPuzzle];
  const feedback = document.getElementById('puzzleFeedback');
  feedback.textContent = `Hint: ${puzzle.hint}`;
  feedback.style.color = "#d72660";
}

// Initialize Puzzle when Puzzle Section Shown
sections[2].addEventListener('transitionend', () => {
  if (currentSection === 2) renderPuzzle();
});

// Enter Key to Check Puzzle
document.getElementById('puzzleInput').addEventListener('keyup', function(e) {
  if (e.key === "Enter") checkPuzzle();
});

// Gallery Navigation
let galleryPos = 0;
const galleryPhotos = document.getElementById('galleryPhotos');
function galleryNav(direction) {
  galleryPos += direction;
  if (galleryPos < 0) galleryPos = 0;
  if (galleryPos >= galleryPhotos.children.length) galleryPos = galleryPhotos.children.length - 1;
  const offset = galleryPhotos.children[galleryPos].offsetLeft;
  galleryPhotos.scrollTo({ left: offset, behavior: 'smooth' });
}

// No Music for this version