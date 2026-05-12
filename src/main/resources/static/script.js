document.addEventListener("DOMContentLoaded", function() {
    fetchTodos();

    document.getElementById("todoForm").addEventListener("submit", function(event) {
        event.preventDefault();
        addTodo();
    });
});

function fetchTodos() {
    fetch('/todos')
        .then(response => response.json())
        .then(data => {
            const todoList = document.getElementById('todoList');
            todoList.innerHTML = '';
            data.forEach(todo => {
                const li = document.createElement('li');
                li.className = "list-group-item d-flex justify-content-between align-items-center";


                const checkbox = document.createElement('input');
                checkbox.type = 'checkbox';
                checkbox.checked = todo.completed;
                checkbox.onclick = () => toggleTodoCompletion(todo);


                const taskText = document.createElement('span');
                taskText.textContent = todo.task + (todo.completed ? ' (완료)' : ' (미완료)');


                const deleteButton = document.createElement('button');
                deleteButton.textContent = '삭제';
                deleteButton.className = "btn btn-danger btn-sm ml-2";
                deleteButton.onclick = () => deleteTodo(todo.id);

                li.appendChild(checkbox);
                li.appendChild(taskText);
                li.appendChild(deleteButton);
                todoList.appendChild(li);
            });
        });
}

function addTodo() {
    const taskInput = document.getElementById("task");
    const task = taskInput.value;

    fetch('/add', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ task })
    })
    .then(response => response.json())
    .then(todo => {
        fetchTodos();
        taskInput.value = '';
    });
}


function toggleTodoCompletion(todo) {
    fetch(`/update/${todo.id}`, {
        method: 'PUT',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: new URLSearchParams({ completed: !todo.completed })
    })
    .then(() => {
        fetchTodos();
    });
}

function deleteTodo(id) {
    if (confirm("정말로 삭제하시겠습니까?")) {
        fetch(`/delete/${id}`, {
            method: 'DELETE'
        })
        .then(() => {
            fetchTodos();
        });
    }
}