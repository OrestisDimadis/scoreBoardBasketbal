let score1 = 0;
let score2 = 0;
let time2 = "40:00";
document.getElementById("score1").textContent = score1;
document.getElementById("score2").textContent = score2;
document.getElementById("time2").textContent = time2;

// Προσθήκη πόντων στην ομάδα 1

function addOneTeam1() {
  score1 += 1;
  document.getElementById("score1").textContent = score1;
}

function addTwoTeam1() {
  score1 += 2;
  document.getElementById("score1").textContent = score1;
}

function addThreeTeam1() {
  score1 += 3;
  document.getElementById("score1").textContent = score1;
}


// Προσθήκη πόντων στην ομάδα 2

function addOneTeam2() {
  score2 += 1;
  document.getElementById("score2").textContent = score2;
}

function addTwoTeam2() {
  score2 += 2;
  document.getElementById("score2").textContent = score2;
}

function addThreeTeam2() {
  score2 += 3;
  document.getElementById("score2").textContent = score2;
}


// Αφαίρεση πόντων στην ομάδα 1

function SubstractOneTeam1() {
  score1 -= 1;
  document.getElementById("score1").textContent = score1;
}

function SubstractTwoTeam1() {
  score1 -= 2;
  document.getElementById("score1").textContent = score1;
}

function SubstractThreeTeam1() {
  score1 -= 3;
  document.getElementById("score1").textContent = score1;
}

// Αφαίρεση πόντων στην ομάδα 2

function SubstractOneTeam2() {
  score2 -= 1;
  document.getElementById("score2").textContent = score2;
}

function SubstractTwoTeam2() {
  score2 -= 2;
  document.getElementById("score2").textContent = score2;
}

function SubstractThreeTeam2() {
  score2 -= 3;
  document.getElementById("score2").textContent = score2;
}


function reset() {
  score1 = 0;
  score2 = 0;
  time2 = "40:00";
  document.getElementById("score1").textContent = score1;
  document.getElementById("score2").textContent = score2;
  document.getElementById("time2").textContent = time2;
}

let totalSeconds = 40 * 60; // 40 λεπτά = 2400 δευτερόλεπτα
let timerInterval = null;
const timeDisplay = document.getElementById('time2');

function updateDisplay() {
  let minutes = Math.floor(totalSeconds / 60);
  let seconds = totalSeconds % 60;
  timeDisplay.textContent = minutes + ": " + seconds;
}

function startTimer() {
  if (timerInterval !== null) return; 

    timerInterval = setInterval(function() {
        if (totalSeconds > 0) {
            totalSeconds--; // Αφαιρεί 1 δευτερόλεπτο
            updateDisplay(); // Δείχνει τον νέο χρόνο στην οθόνη
        } else {
            // Όταν φτάσει στο 00:00
            pauseTimer();
            alert("Λήξη Αγώνα!");
        }
    }, 1000); // 1000ms = 1 δευτερόλεπτο
}

function pauseTimer() {
  clearInterval(timerInterval); // Σταματάει την αντίστροφη μέτρηση
  timerInterval = null; // Επαναφέρει το timerInterval για να μπορεί να ξεκινήσει ξανά
}
           