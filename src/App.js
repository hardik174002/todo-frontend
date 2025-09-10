import React, { useEffect, useState } from "react";
import { fetchTodos, createTodo, toggleTodo } from "./api";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);

  useEffect(() => {
    setLoading(true);
    fetchTodos()
      .then(data => setTodos(data || []))
      .catch(e => setErr(e.message))
      .finally(() => setLoading(false));
  }, []);

  const handleAdd = async (title) => {
    try {
      const created = await createTodo({ title });
      setTodos(prev => [created, ...prev]);
    } catch (e) {
      setErr(e.message);
    }
  };

  const handleToggle = async (id) => {
    try {
      const updated = await toggleTodo(id);
      setTodos(prev => prev.map(t => t.id === updated.id ? updated : t));
    } catch (e) {
      setErr(e.message);
    }
  };

  return (
    <div style={{maxWidth:700, margin:'20px auto', padding:20}}>
      <h2>Todo App</h2>
      <TodoForm onAdd={handleAdd} />
      {err && <div style={{color:'red'}}>{err}</div>}
      {loading ? <div>Loading...</div> : <TodoList todos={todos} onToggle={handleToggle} />}
    </div>
  );
}

export default App;
