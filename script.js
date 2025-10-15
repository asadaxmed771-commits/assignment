// Simple login system
document.getElementById("login-btn").addEventListener("click", () => {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("login-msg");

  if (username === "admin" && password === "luxury123") {
    document.getElementById("login-container").style.display = "none";
    document.getElementById("main-content").classList.remove("hidden");
  } else {
    msg.textContent = "❌ Invalid login details";
    msg.style.color = "red";
  }
});

// Slider logic
let index = 0;
const slides = document.querySelectorAll(".slide");

setInterval(() => {
  slides[index].classList.remove("active");
  index = (index + 1) % slides.length;
  slides[index].classList.add("active");
}, 4000);
