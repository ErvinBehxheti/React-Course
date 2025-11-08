import { useState } from "react";
import "./App.css";

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState("");
  const [editMode, setEditMode] = useState(false)
  const [editId, setEditId] = useState(null)

  const handleSubmit = (e) => {
    e.preventDefault();

    if (text.trim() === "") {
      return
    }

    if (editMode) {
      setTodos(
        prev => prev.map(
          todo => todo.id === editId ? {...todo, text: text} : todo
        )
      )

      setEditMode(false)
      setEditId(null)
      setText("")
      return
    }

    const todo = {
      id: Date.now(),
      text: text,
    };
    setTodos([...todos, todo]);
    localStorage.setItem("todos", JSON.stringify(todo))
    setText("");
  };

  const deleteTodo = (id) => {
    setTodos(prevState => 
      prevState.filter(todo => 
        todo.id !== id
      )
    )
  }

  const editTodo = (id, text) => {
    setEditMode(true)
    setText(text)
    setEditId(id)
  }

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input value={text} onChange={(e) => setText(e.target.value)} />
        <button type="submit">{editMode ? "Edit" : "Add"}</button>
      </form>
      <ul>
        {todos.map((todo, i) => (
          <li key={i}>{todo.text}
            <button onClick={() => deleteTodo(todo.id)}>Delete</button>
            <button onClick={() => editTodo(todo.id, todo.text)}>Edit</button>
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
