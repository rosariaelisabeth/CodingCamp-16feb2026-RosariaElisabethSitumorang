let todos = [];
let filter = "all";

document.getElementById("todoForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let text = document.getElementById("todoInput").value;
    let date = document.getElementById("dateInput").value;

    if (text === "" || date === "") {
        alert("Input must be filled");
        return;
    }

    todos.push({
        text: text,
        date: date,
        done: false
    });

    document.getElementById("todoInput").value = "";
    document.getElementById("dateInput").value = "";

    showTodos();
});

function showTodos() {
    let list = document.getElementById("todoList");
    list.innerHTML = "";

    todos.forEach((todo, index) => {

        if (filter === "active" && todo.done) return;
        if (filter === "done" && !todo.done) return;

        let row = `
        <tr>
            <td class="${todo.done ? 'done' : ''}">${todo.text}</td>
            <td>${todo.date}</td>
            <td>${todo.done ? 'Done' : 'Active'}</td>
            <td>
                <button onclick="toggle(${index})">Done</button>
                <button onclick="deleteTodo(${index})">Delete</button>
            </td>
        </tr>
        `;

        list.innerHTML += row;
    });
}

function toggle(index) {
    todos[index].done = !todos[index].done;
    showTodos();
}

function deleteTodo(index) {
    todos.splice(index, 1);
    showTodos();
}

function deleteAll() {
    todos = [];
    showTodos();
}

function filterTodos(type) {
    filter = type;
    showTodos();
}