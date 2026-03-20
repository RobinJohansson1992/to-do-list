import "./TodoItem.css";

function TodoItem({ todo, onTap, onDelete }) {
  return (
    // if todo.completed = true, set className = "todo-item completed":
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <button id="btnDone" onClick={() => onTap(todo.id)}>
          ✔️
        </button>
      <p id="title">{todo.text}</p>

        <button id="btnDelete" onClick={() => onDelete(todo.id)}>
          ❌
        </button>
    </div>
  );
}

export default TodoItem;
