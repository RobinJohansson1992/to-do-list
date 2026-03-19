import { useState } from "react";
import "./TodoInput.css";

function TodoInput({ onAdd }) {
  const [text, setText] = useState("");

  // if empty string, return:
  function handleAdd() {
    if (text.trim() === "") {
      return;
    }
    onAdd(text.trim());
    setText("");
  }

  return (
    <div className="inputAdd">
      <input
        id="inputField"
        type="text"
        placeholder="Vad ska göras..?"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button id="btnAdd" onClick={handleAdd}>
        LÄGG TILL
      </button>
    </div>
  );
}

export default TodoInput;
