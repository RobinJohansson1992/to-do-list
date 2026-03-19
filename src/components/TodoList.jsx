import TodoInput from "./TodoInput";
import TodoItem from "./TodoItem";
import { useState, useEffect } from "react";
import "./TodoList.css";

function TodoList() {
  // Get saved todos from localStorage:
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem("todolist")) || [],
  );
  // save todos to localStorage when list changes:
  useEffect(() => {
    localStorage.setItem("todolist", JSON.stringify(todos));
  }, [todos]);
  // adds todo to the todo-list:
  function addTodo(text) {
    const newTodo = { id: crypto.randomUUID(), text: text, completed: false };
    setTodos([newTodo, ...todos]);
  }
  // check todo-status (complete/ not complete):
  function checkTodo(id) {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    );
  }
  // remove todo from list:
  function deleteTodo(id) {
    setTodos(todos.filter((todo) => todo.id !== id));
  }

  return (
    <div className="app-box">
      <link
        href="https://fonts.googleapis.com/css2?family=Bitcount+Grid+Double+Ink:wght@100..900&display=swap"
        rel="stylesheet"
      />

      <h1>TO-DO-LIST</h1>

      <div id="to-do-list">
        <TodoInput onAdd={addTodo} />
        <div className="todos-box">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onTap={checkTodo}
              onDelete={deleteTodo}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default TodoList;
