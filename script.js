const cards = document.querySelectorAll(".task-card");
const totalEl = document.getElementById("totalTasks");
const doneEl = document.getElementById("completedTasks");
const efficiencyEl = document.getElementById("efficiency");
const messageEl = document.getElementById("message");

let totalTasks = cards.length;
let doneTasks = 0;

totalEl.textContent = totalTasks;

cards.forEach(card => {
  card.addEventListener("click", () => {
    card.classList.toggle("completed");
    countDone();
  });
});

function countDone() {
  doneTasks = document.querySelectorAll(".task-card.completed").length;
  doneEl.textContent = doneTasks;

  let efficiency = Math.round((doneTasks / totalTasks) * 100);
  efficiencyEl.textContent = efficiency + "%";

  // Motivation / Appreciation messages 💪
  if (efficiency === 100) {
    messageEl.textContent = "🔥 Outstanding! You completed everything! Proud of you 😎💪";
    messageEl.style.color = "#7eff9c";
  } else if (efficiency >= 50) {
    messageEl.textContent = "Keep going! You’re doing great ✨";
    messageEl.style.color = "#ffd26b";
  } else {
    messageEl.textContent = "Come on! You’ve got this 💜 Small steps matter!";
    messageEl.style.color = "#ff8e8e";
  }
}
