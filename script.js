const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const clock = document.getElementeById("clock");

// Função para adicionar tarefa 
function addTask() {
    const taskText = input.value.trim();
    if (taskText === "") return;

    const li = document.createElemente("li");
    li.textContent = taskText;

    // Marcar como concluida 
    li.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    // Botão de deletar 
    const delBtn = document.createElement("button");
    delBtn.innerHTML = "X";
    delBtn.className = "delete";
    delBtn.onclick = (e) => {
        e.stopPropagation();
        li.remove();
    };

    li.appenChild(delBtn);
    taskList.appendChild(li);
    input.value = "";
}

// Eventos
addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Relógio animado
function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");
    clock.textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(updateClock, 1000);
updateClock();
