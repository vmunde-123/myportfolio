 //1) Set the year in footer
document.getElementById("year").textContent = new Date().getFullYear();

// 2) Theme toggle
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("light");
});