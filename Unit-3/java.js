const toggleBtn = document.getElementById("toggleBtn");
const details = document.getElementById("details");

toggleBtn.addEventListener("click", function () {
    details.hidden = !details.hidden;
    toggleBtn.textContent = details.hidden ? "Show Details" : "Hide Details";
});