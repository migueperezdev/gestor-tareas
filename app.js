// app.js

// ========== DATOS ==========

let tasks = [];

function saveTasks() {
    try {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    } catch (error) {
        console.warn('No se pudieron guardar las tareas.', error);
    }
}

function loadTasks() {
    try {
        const saved = localStorage.getItem('tasks');

        if (saved !== null) {
            const savedTasks = JSON.parse(saved);

            if (Array.isArray(savedTasks)) {
                tasks = savedTasks;
            }
        }
    } catch (error) {
        console.warn('No se pudieron cargar las tareas guardadas.', error);
    }
}

function addTask(text) {
    const createdAt = new Date();

    const newTask = {
        id: createdAt.getTime(),
        text: text,
        completed: false,
        createdAt: createdAt.toISOString()
    };

    tasks.push(newTask);
    saveTasks();
}

function getTasks() {
    return tasks;
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
}

function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, completed: !task.completed }
            : task
    );

    saveTasks();
}

function clearCompletedTasks() {
    tasks = tasks.filter(task => !task.completed);
    saveTasks();
}

// ========== INTERFAZ ==========

// 1. Seleccionar elementos del DOM
const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');
const pendingCount = document.getElementById('pendingCount');
const clearCompletedButton = document.getElementById('clearCompletedButton');
const taskFilter = document.getElementById('taskFilter');

const timeFormatter = new Intl.DateTimeFormat('es-ES', {
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23'
});

// 2. Mostrar las tareas según el filtro elegido
function renderTasks() {
    const currentTasks = getTasks();
    const pendingTasks = currentTasks.filter(task => !task.completed);

    pendingCount.textContent = pendingTasks.length;
    clearCompletedButton.disabled = pendingTasks.length === currentTasks.length;

    let visibleTasks = currentTasks;

    if (taskFilter.value === 'pending') {
        visibleTasks = pendingTasks;
    } else if (taskFilter.value === 'completed') {
        visibleTasks = currentTasks.filter(task => task.completed);
    }

    taskList.innerHTML = '';

    visibleTasks.forEach(task => {
        const li = document.createElement('li');
        const span = document.createElement('span');
        const deleteBtn = document.createElement('button');

        span.textContent = task.text;

        // Recuperar la fecha de creación a partir del texto guardado
        const createdAt = new Date(task.createdAt ?? task.id);

        if (!Number.isNaN(createdAt.getTime())) {
            const creationTime = document.createElement('small');
            creationTime.textContent = `Creada a las ${timeFormatter.format(createdAt)}`;
            span.appendChild(document.createElement('br'));
            span.appendChild(creationTime);
        }

        if (task.completed) {
            li.classList.add('completed');
        }

        span.addEventListener('click', () => {
            toggleTask(task.id);
            renderTasks();
        });

        deleteBtn.textContent = '🗑️';
        deleteBtn.className = 'delete-btn';

        deleteBtn.addEventListener('click', () => {
            deleteTask(task.id);
            renderTasks();
        });

        li.appendChild(span);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}

// 3. Añadir una tarea
addButton.addEventListener('click', () => {
    const text = taskInput.value.trim();

    if (text === '') {
        alert('Escribe una tarea primero');
        return;
    }

    addTask(text);
    renderTasks();

    taskInput.value = '';
    taskInput.focus();
});

// 4. Permitir añadir con Enter
taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addButton.click();
    }
});

// 5. Limpiar tareas completadas
clearCompletedButton.addEventListener('click', () => {
    clearCompletedTasks();
    renderTasks();
});

// 6. Actualizar la vista al cambiar el filtro
taskFilter.addEventListener('change', renderTasks);

// 7. Recuperar las tareas guardadas y mostrar la lista
loadTasks();
renderTasks();