// ========================================
// BASIC PRACTICE SECTION
// ========================================

const practiceBtn = document.getElementById('practiceBtn');
const output = document.getElementById('output');

practiceBtn.addEventListener('click', function () {
    // Demo student object
    const student = {
        name: "Shri Lakshmi M",
        age: 23,
        skills: ["HTML", "CSS", "JavaScript"],
        learning: true
    };

    output.innerHTML = `
        <h3>JavaScript Practice Results:</h3>
        <p><strong>Student:</strong> ${student.name}</p>
        <p><strong>Age:</strong> ${student.age}</p>
        <p><strong>Skills:</strong> ${student.skills.join(", ")}</p>
        <p><strong>Learning:</strong> ${student.learning}</p>
        <p><strong>Total Skills:</strong> ${student.skills.length}</p>
    `;
});

// ========================================
// TASK MANAGER
// ========================================

const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const taskForm = document.getElementById('taskForm');
const filterButtons = document.querySelectorAll('.filter-btn');

let tasks = [];
let currentFilter = 'all';

function createTask(title, completed = false) {
    return {
        id: Date.now(),
        title,
        completed,
        createdAt: new Date()
    };
}

function displayMessage(message, type = 'info') {
    output.innerHTML = `
        <div class="message ${type}">
            <strong>${type.toUpperCase()}:</strong> ${message}
        </div>
    `;
}

function addTask(title) {
    const newTask = createTask(title);
    tasks.push(newTask);
    saveTasksToLocalStorage();
    renderTasks();
    updateTaskCount();
    displayMessage(`Task "${title}" added successfully!`, 'success');
}

function deleteTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    tasks = tasks.filter(t => t.id !== taskId);
    saveTasksToLocalStorage();
    renderTasks();
    updateTaskCount();
    displayMessage(`Task "${task.title}" deleted!`, 'info');
}

function toggleTask(taskId) {
    const task = tasks.find(t => t.id === taskId);
    if (task) {
        task.completed = !task.completed;
        saveTasksToLocalStorage();
        renderTasks();
        updateTaskCount();
        displayMessage(`Task "${task.title}" marked as ${task.completed ? "completed " : "active "}`, 'success');
    }
}

function getFilteredTasks() {
    if (currentFilter === 'active') return tasks.filter(t => !t.completed);
    if (currentFilter === 'completed') return tasks.filter(t => t.completed);
    return tasks;
}

function renderTasks() {
    taskList.innerHTML = '';
    const filteredTasks = getFilteredTasks();

    if (filteredTasks.length === 0) {
        const emptyMessage = document.createElement('li');
        emptyMessage.className = 'empty-message';
        emptyMessage.style.textAlign = 'center';
        emptyMessage.textContent =
            currentFilter === 'completed' ? 'No completed tasks ' :
            currentFilter === 'active' ? 'No active tasks' :
            'No tasks yet. Add one!';
        taskList.appendChild(emptyMessage);
        return;
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = 'task-item';
        if (task.completed) li.classList.add('completed');

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTask(task.id));

        const span = document.createElement('span');
        span.textContent = task.title;

        const btn = document.createElement('button');
        btn.textContent = 'Delete';
        btn.className = 'task-delete';
        btn.addEventListener('click', () => deleteTask(task.id));

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(btn);
        taskList.appendChild(li);
    });
}

function updateTaskCount() {
    const activeCount = tasks.filter(t => !t.completed).length;
    const completedCount = tasks.filter(t => t.completed).length;
    const total = tasks.length;

    const taskCount = document.getElementById('taskCount');
    if (total === 0) {
        taskCount.textContent = 'No tasks yet';
    } else {
        taskCount.textContent = `${activeCount} active, ${completedCount} completed (${total} total)`;
    }
}

function saveTasksToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function loadTasksFromLocalStorage() {
    const saved = localStorage.getItem('tasks');
    if (saved) {
        tasks = JSON.parse(saved).map(t => ({ ...t, createdAt: new Date(t.createdAt) }));
    }
}

taskForm.addEventListener('submit', e => {
    e.preventDefault();
    const text = taskInput.value.trim();
    if (!text) return;
    addTask(text);
    taskInput.value = '';
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        renderTasks();
    });
});

// Initialize app
function initializeApp() {
    loadTasksFromLocalStorage();
    renderTasks();
    updateTaskCount();
}
document.addEventListener('DOMContentLoaded', initializeApp);
