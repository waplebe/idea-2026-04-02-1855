document.addEventListener('DOMContentLoaded', () => {
    const newTaskButton = document.getElementById('newTaskButton');
    const taskList = document.getElementById('task-list');

    // Fetch tasks from the backend
    fetch('/tasks')
        .then(response => response.json())
        .then(tasks => {
            taskList.innerHTML = ''; // Clear existing tasks
            tasks.forEach(task => {
                const taskElement = document.createElement('div');
                taskElement.textContent = `${task.title} - ${task.description}`;
                taskList.appendChild(taskElement);
            });
        })
        .catch(error => console.error('Error fetching tasks:', error));

    // Add new task
    newTaskButton.addEventListener('click', () => {
        const title = prompt("Enter task title:");
        const description = prompt("Enter task description:");

        if (title && description) {
            fetch('/tasks', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ title: title, description: description })
            })
            .then(response => response.json())
            .then(newTask => {
                taskList.innerHTML = ''; // Clear existing tasks
                const taskElement = document.createElement('div');
                taskElement.textContent = `${newTask.title} - ${newTask.description}`;
                taskList.appendChild(taskElement);
                alert('Task created successfully!');
            })
            .catch(error => console.error('Error creating task:', error));
        }
    });
});