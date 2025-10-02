
function updateTime() {
    const now = new Date();
    
    // Format time (e.g., 12:09 PM)
    const timeOptions = { hour: '2-digit', minute: '2-digit', hour12: true };
    const timeString = now.toLocaleTimeString('en-US', timeOptions);
    document.getElementById('time-display').textContent = timeString;

    // Format date (e.g., Thursday, October 2)
    const dateOptions = { weekday: 'long', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString('en-US', dateOptions);
    document.getElementById('date-display').textContent = dateString;
}

// Update time immediately and then every second
updateTime();
setInterval(updateTime, 1000);


// --- 2. TO-DO LIST ---

let tasks = JSON.parse(localStorage.getItem('dashboardTasks')) || [
    { id: 1, text: "Finish dashboard UI and basic JS", done: true },
    { id: 2, text: "Integrate a real Weather API (e.g., OpenWeatherMap)", done: false },
    { id: 3, text: "Read for 30 minutes", done: false }
];

function saveTasks() {
    localStorage.setItem('dashboardTasks', JSON.stringify(tasks));
}

function renderTasks() {
    const container = document.getElementById('tasks-container');
    container.innerHTML = ''; // Clear existing tasks

    tasks.forEach(task => {
        const item = document.createElement('div');
        item.className = `todo-item ${task.done ? 'done' : ''}`;
        
        item.innerHTML = `
            <input type="checkbox" id="task-${task.id}" ${task.done ? 'checked' : ''} data-task-id="${task.id}">
            <label for="task-${task.id}">${task.text}</label>
        `;
        
        container.appendChild(item);
    });

    // Add event listeners for the new checkboxes
    document.querySelectorAll('.todo-item input[type="checkbox"]').forEach(checkbox => {
        checkbox.addEventListener('change', toggleTaskDone);
    });
}

function toggleTaskDone(event) {
    const taskId = parseInt(event.target.dataset.taskId);
    const task = tasks.find(t => t.id === taskId);
    
    if (task) {
        task.done = event.target.checked;
        saveTasks();
        renderTasks(); // Re-render to apply 'done' styling
    }
}

document.getElementById('add-task-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const input = document.getElementById('new-task-input');
    const newTaskText = input.value.trim();

    if (newTaskText) {
        // Calculate the next ID (prevents issues if a task is deleted)
        const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;
        tasks.push({ id: newId, text: newTaskText, done: false });
        saveTasks();
        renderTasks();
        input.value = ''; 
    }
});


renderTasks();
