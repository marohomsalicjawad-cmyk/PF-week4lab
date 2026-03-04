// Initialize tasks array and load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let filter = 'all'; // Default filter (all tasks)

// Function to render tasks with a 1-second delay (simulating a loading effect)
function renderTasks() {
    // Show loading effect for 1 second
    setTimeout(() => {
        const taskList = document.getElementById('taskList');
        const taskCounter = document.getElementById('taskCounter');
        taskList.innerHTML = '';  // Clear the existing list

        const filteredTasks = filterTasks(tasks, filter);

        if (filteredTasks.length === 0) {
            taskList.innerHTML = '<li class="empty">No tasks available</li>';
        } else {
            filteredTasks.forEach((task, index) => {
                const li = document.createElement('li');
                li.classList.toggle('completed', task.completed);

                // Display task text and the delete button
                li.innerHTML = `
                    <span>${task.text}</span>
                    <button class="delete-btn" data-index="${index}">Delete</button>
                `;
                taskList.appendChild(li);
            });
        }

        // Update the task counter
        taskCounter.textContent = `Total Tasks: ${tasks.length}`;

        // Save tasks to localStorage
        localStorage.setItem('tasks', JSON.stringify(tasks));
    }, 1000);  // 1-second delay
}

// Function to filter tasks based on the selected filter
function filterTasks(tasks, filter) {
    switch (filter) {
        case 'completed':
            return tasks.filter(task => task.completed);
        case 'pending':
            return tasks.filter(task => !task.completed);
        default:
            return tasks; // 'all'
    }
}

// Add task event listener
document.getElementById('addTaskBtn').addEventListener('click', () => {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();

    if (taskText) {
        tasks.push({ text: taskText, completed: false });
        taskInput.value = '';  // Clear the input field
        renderTasks();  // Re-render the task list
    }
});

// Event delegation for task completion toggle and deletion
document.getElementById('taskList').addEventListener('click', (e) => {
    const taskIndex = e.target.closest('li')?.querySelector('.delete-btn')?.dataset.index;

    if (taskIndex !== undefined) {
        // Delete task
        tasks.splice(taskIndex, 1);
        renderTasks(); // Re-render after deleting
    }

    if (e.target.tagName === 'SPAN' || e.target.tagName === 'LI') {
        // Toggle task completion status
        const index = Array.from(e.target.closest('ul').children).indexOf(e.target.closest('li'));
        tasks[index].completed = !tasks[index].completed;
        renderTasks(); // Re-render after completion toggle
    }
});

// Filter tasks based on filter button click
document.getElementById('allBtn').addEventListener('click', () => {
    filter = 'all';
    renderTasks();
});
document.getElementById('completedBtn').addEventListener('click', () => {
    filter = 'completed';
    renderTasks();
});
document.getElementById('pendingBtn').addEventListener('click', () => {
    filter = 'pending';
    renderTasks();
});

// Initial render
renderTasks();