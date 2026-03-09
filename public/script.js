let token = "";

async function signup() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  await fetch("/signup", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({username,password}) });
  alert("Inscrit avec succès ! Connectez-vous.");
}

async function login() {
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;
  const res = await fetch("/login", { method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({username,password}) });
  const data = await res.json();
  if (data.token) {
    token = data.token;
    document.getElementById("auth").style.display="none";
    document.getElementById("app").style.display="block";
    loadTasks();
  } else {
    alert("Login failed");
  }
}

const api="/tasks";

async function loadTasks() {
  const res = await fetch(api, { headers: { Authorization: `Bearer ${token}` } });
  const tasks = await res.json();
  const list = document.getElementById("taskList");
  list.innerHTML="";
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `
      <input value="${task.title}" onchange="updateTask('${task._id}', this.value)">
      <button onclick="deleteTask('${task._id}')">Supprimer</button>
    `;
    list.appendChild(li);
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");
  await fetch(api, { method:"POST", headers:{"Content-Type":"application/json", Authorization:`Bearer ${token}`}, body:JSON.stringify({title:input.value}) });
  input.value="";
  loadTasks();
}

async function updateTask(id, title) {
  await fetch(`${api}/${id}`, { method:"PUT", headers:{"Content-Type":"application/json", Authorization:`Bearer ${token}`}, body:JSON.stringify({title,status:"pending"}) });
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`${api}/${id}`, { method:"DELETE", headers:{ Authorization:`Bearer ${token}` } });
  loadTasks();
}