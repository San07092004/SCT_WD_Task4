document.getElementById('add-task').addEventListener('click', addTask);

function addTask() {
    const taskInput = document.getElementById('task-input');
    const taskDate = document.getElementById('task-date');
    const taskValue = taskInput.value.trim();
    const dateValue = taskDate.value;

    if (taskValue === '') {
        alert('Please enter a task!');
        return;
    }

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskValue} <small>${dateValue ? `(${new Date(dateValue).toLocaleString()})` : ''}</small></span>
        <div>
            <button class="complete">✔</button>
            <button class="edit">✎</button>
            <button class="delete">✖</button>
        </div>
    `;

    document.getElementById('task-list').appendChild(li);

    // Add event listeners for buttons
    li.querySelector('.delete').addEventListener('click', () => li.remove());
    li.querySelector('.complete').addEventListener('click', () => li.classList.toggle('completed'));
    li.querySelector('.edit').addEventListener('click', () => editTask(li));

    taskInput.value = '';
    taskDate.value = '';
}

function editTask(li) {
    const text = li.querySelector('span').innerText;
    const parts = text.split(' (');
    const taskText = parts[0];
    const taskInput = document.getElementById('task-input');
    taskInput.value = taskText;
    li.remove();
}
