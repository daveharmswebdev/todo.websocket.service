const socket = new WebSocket('ws://localhost:8080');
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo');
const todoList = document.getElementById('todo-list');

socket.onopen = () => {
    console.log('Connected to WebSocket server');
};

socket.onmessage = (event) => {
    const message = JSON.parse(event.data);
    
    switch (message.type) {
        case 'initial':
        case 'get':
            renderTodos(message.payload);
            break;
        case 'create':
            addTodoToList(message.payload);
            break;
        case 'update':
            updateTodoInList(message.payload);
            break;
        case 'delete':
            removeTodoFromList(message.payload.id);
            break;
        case 'status':
            updateStatus(message.payload.status);
            break;
        case 'error':
            console.error('Server error:', message.payload.message);
            break;
    }

    function updateStatus(status) {
        const statusElement = document.getElementById('current-status');
        if (statusElement) {
            statusElement.textContent = `Current Status: ${status}`;
            statusElement.className = `status-${status.toLowerCase().replace(' ', '-')}`;
        }
    }
};

socket.onclose = () => {
    console.log('Disconnected from WebSocket server');
};

addTodoBtn.addEventListener('click', () => {
    const title = todoInput.value.trim();
    if (title) {
        socket.send(JSON.stringify({
            type: 'create',
            payload: { title }
        }));
        todoInput.value = '';
    }
});

function renderTodos(todos) {
    todoList.innerHTML = '';
    todos.forEach(todo => addTodoToList(todo));
}

function addTodoToList(todo) {
    const li = document.createElement('li');
    li.dataset.id = todo.id;
    
    const todoText = document.createElement('span');
    todoText.textContent = todo.title;
    todoText.style.textDecoration = todo.completed ? 'line-through' : 'none';
    
    const statusText = document.createElement('span');
    statusText.textContent = todo.status || 'No Status';
    statusText.classList.add('todo-status');
    
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.classList.add('delete-btn');
    deleteBtn.addEventListener('click', () => {
        socket.send(JSON.stringify({
            type: 'delete',
            payload: { id: todo.id }
        }));
    });

    li.appendChild(todoText);
    li.appendChild(statusText);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
}

function updateTodoInList(todo) {
    const todoTextElement = document.querySelector(`li[data-id="${todo.id}"] span:first-child`);
    const statusTextElement = document.querySelector(`li[data-id="${todo.id}"] .todo-status`);
    
    if (todoTextElement) {
        todoTextElement.textContent = todo.title;
        todoTextElement.style.textDecoration = todo.completed ? 'line-through' : 'none';
    }
    
    if (statusTextElement) {
        statusTextElement.textContent = todo.status || 'No Status';
    }
}

function removeTodoFromList(id) {
    const todoElement = document.querySelector(`li[data-id="${id}"]`);
    if (todoElement) {
        todoElement.remove();
    }
}
