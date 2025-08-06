let taskList = JSON.parse(localStorage.getItem("tasks")) || [];

function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  taskList.forEach((taskObj, index) => {
    const li = document.createElement("li");
    li.textContent = taskObj.text;

    const btn = document.createElement("button");
    btn.textContent = "❌";
    btn.onclick = () => {
      taskList.splice(index, 1);
      updateLocalStorage();
      renderTasks();
    };

    li.appendChild(btn);
    list.appendChild(li);
  });
}

function addTask() {
  const taskInput = document.getElementById("taskInput");
  const reminderInput = document.getElementById("reminderInput");

  const taskText = taskInput.value.trim();
  const reminderMinutes = parseInt(reminderInput.value);

  if (taskText !== "") {
    const taskObj = {
      text: taskText,
      reminder: isNaN(reminderMinutes) ? null : reminderMinutes
    };

    taskList.push(taskObj);
    updateLocalStorage();
    renderTasks();

    if (taskObj.reminder) {
      setReminder(taskText, taskObj.reminder);
    }

    taskInput.value = "";
    reminderInput.value = "";
  }
}

function setReminder(taskText, minutes) {
  const milliseconds = minutes * 60 * 1000;

  setTimeout(() => {
    const sound = document.getElementById("reminderSound");

    // Send browser notification if allowed
    if (Notification.permission === "granted") {
      new Notification("⏰ Reminder!", {
        body: `Task: ${taskText}`,
        icon: "https://cdn-icons-png.flaticon.com/512/190/190411.png"
      });
      sound.play();
    } else {
      alert(`⏰ Reminder: ${taskText}`);
      sound.play();
    }
  }, milliseconds);
}

function updateLocalStorage() {
  localStorage.setItem("tasks", JSON.stringify(taskList));
}

// Request notification permission on load
if (Notification.permission !== "granted" && Notification.permission !== "denied") {
  Notification.requestPermission();
}

// Render tasks on page load
renderTasks();

// -----------------------------
// Dark Mode Toggle Logic
// -----------------------------
const toggle = document.getElementById("themeToggle");

toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark", toggle.checked);
  localStorage.setItem("darkMode", toggle.checked);
});

// Apply stored dark mode preference
if (localStorage.getItem("darkMode") === "true") {
  toggle.checked = true;
  document.body.classList.add("dark");
}
