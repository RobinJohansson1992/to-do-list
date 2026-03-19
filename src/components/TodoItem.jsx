import "./TodoItem.css";

function TodoItem({ todo, onTap, onDelete }) {
  return (
    <div className={`todo-item ${todo.completed ? "completed" : ""}`}>
      <p>📌</p>
      <p id="title">{todo.text}</p>

      <div className="buttonContainer">
        <button id="btnDone" onClick={() => onTap(todo.id)}>
          ✔️
        </button>

        <button id="btnDelete" onClick={() => onDelete(todo.id)}>
          ❌
        </button>
      </div>
    </div>
  );
}

export default TodoItem;
