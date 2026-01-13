let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  let name = taskName.value;
  let date = taskDate.value;
  let priority = taskPriority.value;

  if (!name || !date) return;

  tasks.push({ name, date, priority, done:false });
  save();
  render();
}

function toggle(i) {
  tasks[i].done = !tasks[i].done;
  save();
  render();
}

function removeTask(i) {
  tasks.splice(i,1);
  save();
  render();
}

function render() {
  taskBoard.innerHTML = "";
  tasks.forEach((t,i)=>{
    let div = document.createElement("div");
    div.className = `task ${t.priority.toLowerCase()} ${t.done?"done":""}`;
    div.innerHTML = `
      <h3>${t.name}</h3>
      <p>Due: ${t.date}</p>
      <p>Priority: ${t.priority}</p>
      <button onclick="toggle(${i})">Mark Done</button>
      <button onclick="removeTask(${i})">Delete</button>
    `;
    taskBoard.appendChild(div);
  });
}

render();
