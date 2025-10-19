document.addEventListener('DOMContentLoaded', () => {
    const taskInput = document.getElementById('task-input');
    const addTaskBtn = document.getElementById('add-task-btn');
    const taskList = document.getElementById('task-list');

    // Function to handle removing a task
    function removeTask(event) {
        // The event target is the button; we want its parent (the <li>)
        const listItem = event.target.parentNode;
        taskList.removeChild(listItem);
    }

    // Attach the remove functionality to any existing 'Remove' buttons
    taskList.querySelectorAll('.remove-btn').forEach(button => {
        button.addEventListener('click', removeTask);
    });

    // Function to add a new task
    function addTask() {
        const taskText = taskInput.value.trim();

        if (taskText === "") {
            alert("Please enter a valid task description!");
            return;
        }

        // 1. Create the new list item (li)
        const listItem = document.createElement('li');
        
        // 2. Create the task text span
        const taskSpan = document.createElement('span');
        taskSpan.textContent = taskText;
        
        // 3. Create the remove button
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-btn');
        
        // 4. Attach the remove event listener to the NEW button
        removeBtn.addEventListener('click', removeTask);

        // 5. Assemble the components
        listItem.appendChild(taskSpan);
        listItem.appendChild(removeBtn);

        // 6. Add the new item to the task list
        taskList.appendChild(listItem);

        // 7. Clear the input field for the next task
        taskInput.value = '';
        taskInput.focus(); // Keep focus on the input field
    }

    // Event listener for the 'Add Task' button click
    addTaskBtn.addEventListener('click', addTask);

    // Event listener for the 'Enter' key press in the input field
    taskInput.addEventListener('keypress', function(e) {
        if (e.key === 'Enter') {
            addTask();
        }
    });
});