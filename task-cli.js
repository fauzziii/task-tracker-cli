const fs = require("fs");

const FILE = "tasks.json";

// Ambil data dari JSON
function loadTasks() {
  if (!fs.existsSync(FILE)) {
    fs.writeFileSync(FILE, JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync(FILE));
}

// Simpan data ke JSON
function saveTasks(tasks) {
  fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}

// Generate ID
function generateId(tasks) {
  return tasks.length ? tasks[tasks.length - 1].id + 1 : 1;
}

// Tambah Task
function addTask(desc) {
  if (!desc) return console.log("Masukkan deskripsi task!");

  const tasks = loadTasks();

  const newTask = {
    id: generateId(tasks),
    description: desc,
    status: "todo",
    createdAt: new Date(),
    updatedAt: new Date(),
  };

  tasks.push(newTask);
  saveTasks(tasks);

  console.log(`Task berhasil ditambahkan (ID: ${newTask.id})`);
}

// Update Task
function updateTask(id, desc) {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id == id);

  if (!task) return console.log("Task tidak ditemukan");

  task.description = desc;
  task.updatedAt = new Date();

  saveTasks(tasks);
  console.log("Task berhasil diupdate");
}

// Hapus Task
function deleteTask(id) {
  let tasks = loadTasks();
  const newTasks = tasks.filter((t) => t.id != id);

  if (tasks.length === newTasks.length) {
    return console.log("Task tidak ditemukan");
  }

  saveTasks(newTasks);
  console.log("Task berhasil dihapus");
}

// Ubah Status
function markTask(id, status) {
  const tasks = loadTasks();
  const task = tasks.find((t) => t.id == id);

  if (!task) return console.log("Task tidak ditemukan");

  task.status = status;
  task.updatedAt = new Date();

  saveTasks(tasks);
  console.log(`Task diubah jadi ${status}`);
}

// List Task
function listTasks(filter) {
  const tasks = loadTasks();

  const result = filter ? tasks.filter((t) => t.status === filter) : tasks;

  if (result.length === 0) {
    return console.log("Tidak ada task");
  }

  result.forEach((t) => {
    console.log(`[${t.id}] ${t.description} (${t.status})`);
  });
}

// ======================
// CLI CONTROL
// ======================

const args = process.argv.slice(2);
const command = args[0];

switch (command) {
  case "add":
    addTask(args[1]);
    break;

  case "update":
    updateTask(args[1], args[2]);
    break;

  case "delete":
    deleteTask(args[1]);
    break;

  case "mark-in-progress":
    markTask(args[1], "in-progress");
    break;

  case "mark-done":
    markTask(args[1], "done");
    break;

  case "list":
    listTasks(args[1]);
    break;

  default:
    console.log("Command tidak dikenali");
}
