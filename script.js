console.log("🔥 Live script loaded at " + new Date().toISOString());

window.onload = function () {
  document.getElementById("predictionModal").style.display = "flex";
  fetchPredictionData();
  fetchGender();
};

let gender = null;

function fetchGender() {
  fetch("gender.json")
    .then(res => res.json())
    .then(data => {
      gender = data.gender.toLowerCase();
      const revealText = document.getElementById("revealText");
      if (gender === "girl") {
        revealText.textContent = "It's a Girl!";
      } else {
        revealText.textContent = "It's a Boy!";
      }
    });
}

function selectPrediction(choice) {
  fetch("save_prediction.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `prediction=${choice}`,
  })
    .then(res => res.json())
    .then(() => {
      document.getElementById("predictionModal").style.display = "none";
      fetchPredictionData();
    });
}

function fetchPredictionData() {
  fetch("predictions.json?t=" + new Date().getTime())
    .then(res => res.json())
    .then(data => {
      const total = data.boy + data.girl;
      if (total === 0) return;
      const boy = Math.round((data.boy / total) * 100);
      const girl = 100 - boy;
      document.getElementById("boyBar").style.width = boy + "%";
      document.getElementById("boyBar").innerText = boy + "%";
      document.getElementById("girlBar").style.width = girl + "%";
      document.getElementById("girlBar").innerText = girl + "%";
    });
}

// Scratch logic
const canvas = document.getElementById("scratchCanvas");
const ctx = canvas.getContext("2d");

// Fill the canvas with a grey scratch layer
ctx.fillStyle = "#888";
ctx.fillRect(0, 0, canvas.width, canvas.height);

// Draw "Scratch Here!" text on top of the scratch layer so it gets erased
ctx.font = "bold 32px sans-serif";
ctx.fillStyle = "#fff";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillText("Scratch Here!", canvas.width / 2, canvas.height / 2);

let isDrawing = false;
let totalPixels = canvas.width * canvas.height;
let clearedPixels = 0;

// Desktop events
canvas.addEventListener("mousedown", () => isDrawing = true);
canvas.addEventListener("mouseup", () => isDrawing = false);
canvas.addEventListener("mouseleave", () => isDrawing = false);
canvas.addEventListener("mousemove", scratch);

// Mobile events
canvas.addEventListener("touchstart", e => {
  e.preventDefault();
  isDrawing = true;
  scratch(e);
});
canvas.addEventListener("touchend", e => {
  e.preventDefault();
  isDrawing = false;
});
canvas.addEventListener("touchcancel", e => {
  e.preventDefault();
  isDrawing = false;
});
canvas.addEventListener("touchmove", e => {
  e.preventDefault();
  scratch(e);
});

function scratch(e) {
  if (!isDrawing) return;

  const rect = canvas.getBoundingClientRect();
  let x, y;

  if (e.touches && e.touches.length > 0) {
    x = e.touches[0].clientX - rect.left;
    y = e.touches[0].clientY - rect.top;
  } else {
    x = e.clientX - rect.left;
    y = e.clientY - rect.top;
  }

  ctx.globalCompositeOperation = "destination-out";
  ctx.beginPath();
  ctx.arc(x, y, 15, 0, Math.PI * 2);
  ctx.fill();

  clearedPixels += Math.PI * 15 * 15;
  if (clearedPixels / totalPixels > 0.6) {
    triggerReveal();
  }
}

function triggerReveal() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  document.getElementById("revealText").style.color = "#000";

  const popup = document.getElementById("revealPopup");
  popup.style.display = "flex";
  setTimeout(() => popup.classList.add("show"), 10);

  launchConfetti();

  const popupText = document.getElementById("popupText");
  if (gender === "girl") {
    popupText.innerText = "It's a Girl!";
    document.body.style.background = "#ffc0cb";
  } else {
    popupText.innerText = "It's a Boy!";
    document.body.style.background = "#add8e6";
  }

  document.getElementById("messageSection").classList.remove("hidden");
  canvas.style.pointerEvents = "none";
  canvas.style.opacity = "0";
}

function launchConfetti() {
  var duration = 5 * 1000;
  var animationEnd = Date.now() + duration;
  var defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 1000 };

  function randomInRange(min, max) {
    return Math.random() * (max - min) + min;
  }

  var interval = setInterval(function () {
    var timeLeft = animationEnd - Date.now();

    if (timeLeft <= 0) {
      return clearInterval(interval);
    }

    var particleCount = 10 * (timeLeft / duration);
    confetti(Object.assign({}, defaults, {
      particleCount,
      origin: {
        x: randomInRange(0.1, 0.9),
        y: Math.random() - 0.2
      }
    }));
  }, 250);
}

function closeReveal() {
  document.getElementById("revealPopup").style.display = "none";
}

function submitMessage() {
  const sender = document.getElementById("sender").value.trim();
  const message = document.getElementById("message").value.trim();
  const status = document.getElementById("messageStatus");

  if (!sender || !message) {
    status.innerText = "Please enter name and message.";
    return;
  }

  fetch("save_message.php", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: `sender=${encodeURIComponent(sender)}&message=${encodeURIComponent(message)}`
  })
    .then(res => res.text())
    .then(() => {
      status.innerText = "Message sent!";
      document.getElementById("sender").value = "";
      document.getElementById("message").value = "";
    });
}
