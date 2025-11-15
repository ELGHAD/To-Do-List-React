// ToDoList.jsx
import React, { useState, useEffect } from "react";

const styles = {
  app: {
    minHeight: "100vh",
    width: "100vw",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    paddingTop: "40px",
    boxSizing: "border-box",
    background: "linear-gradient(135deg, #0f172a, #020617)",
    fontFamily:
      "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif",
  },

  card: {
    width: "100%",
    maxWidth: "480px",
    backgroundColor: "#0b1120",
    borderRadius: "16px",
    padding: "24px 20px",
    boxShadow: "0 20px 35px rgba(0,0,0,0.4)",
    border: "1px solid rgba(148, 163, 184, 0.35)",
    color: "#e5e7eb",
  },

  header: {
    marginBottom: "18px",
  },

  title: {
    fontSize: "1.6rem",
    fontWeight: "700",
    marginBottom: "4px",
  },

  subtitle: {
    fontSize: "0.85rem",
    color: "#9ca3af",
  },

  form: {
    display: "flex",
    gap: "8px",
    marginTop: "16px",
  },

  input: {
    flex: 1,
    padding: "10px 12px",
    borderRadius: "10px",
    border: "1px solid #4b5563",
    backgroundColor: "#020617",
    color: "#e5e7eb",
    outline: "none",
    fontSize: "0.95rem",
  },

  buttonPrimary: {
    padding: "10px 14px",
    borderRadius: "10px",
    border: "none",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "0.9rem",
    background: "linear-gradient(135deg, #38bdf8, #0ea5e9)",
    color: "#020617",
    whiteSpace: "nowrap",
  },

  filters: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: "18px",
    marginBottom: "10px",
  },

  filterButtons: {
    display: "flex",
    gap: "6px",
  },

  filterBtn: (active) => ({
    padding: "6px 10px",
    borderRadius: "999px",
    border: active ? "1px solid #38bdf8" : "1px solid #4b5563",
    backgroundColor: active ? "rgba(56, 189, 248, 0.1)" : "transparent",
    color: active ? "#e5e7eb" : "#9ca3af",
    fontSize: "0.8rem",
    cursor: "pointer",
  }),

  clearBtn: {
    border: "none",
    background: "transparent",
    color: "#9ca3af",
    fontSize: "0.8rem",
    cursor: "pointer",
    textDecoration: "underline",
  },

  list: {
    listStyle: "none",
    marginTop: "4px",
    padding: 0,
    maxHeight: "320px",
    overflowY: "auto",
  },

  item: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "8px 10px",
    borderRadius: "10px",
    backgroundColor: "rgba(15, 23, 42, 0.9)",
    border: "1px solid rgba(51,65,85,0.9)",
    marginBottom: "6px",
  },

  left: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
  },

  checkbox: {
    width: "16px",
    height: "16px",
    accentColor: "#38bdf8",
    cursor: "pointer",
  },

  text: (done) => ({
    fontSize: "0.95rem",
    color: done ? "#6b7280" : "#e5e7eb",
    textDecoration: done ? "line-through" : "none",
  }),

  deleteBtn: {
    border: "none",
    backgroundColor: "transparent",
    color: "#f97373",
    cursor: "pointer",
    fontSize: "0.95rem",
  },

  empty: {
    textAlign: "center",
    color: "#6b7280",
    fontSize: "0.9rem",
    marginTop: "14px",
  },
};

function ToDoList() {
  const [todos, setTodos] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  // Load from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("todos-react-basic");
    if (saved) {
      setTodos(JSON.parse(saved));
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("todos-react-basic", JSON.stringify(todos));
  }, [todos]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const text = newTask.trim();
    if (!text) return;

    const newTodo = {
      id: Date.now(),
      text,
      done: false,
    };

    setTodos([newTodo, ...todos]);
    setNewTask("");
  };

  const toggleTodo = (id) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const deleteTodo = (id) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  const clearCompleted = () => {
    setTodos((prev) => prev.filter((t) => !t.done));
  };

  const filteredTodos = todos.filter((t) => {
    if (filter === "active") return !t.done;
    if (filter === "done") return t.done;
    return true;
  });

  const remainingCount = todos.filter((t) => !t.done).length;

  return (
    <div style={styles.app}>
      <div style={styles.card}>
        <header style={styles.header}>
          <h1 style={styles.title}>ToDo List</h1>
          <p style={styles.subtitle}>
            Simple React ToDo — ajoute, coche, supprime.
            <br />
            Tâches restantes : <strong>{remainingCount}</strong>
          </p>
        </header>

        <form onSubmit={handleAddTask} style={styles.form}>
          <input
            style={styles.input}
            type="text"
            placeholder="Nouvelle tâche... (ex: Réviser React)"
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
          />
          <button type="submit" style={styles.buttonPrimary}>
            + Ajouter
          </button>
        </form>

        <div style={styles.filters}>
          <div style={styles.filterButtons}>
            <button
              type="button"
              style={styles.filterBtn(filter === "all")}
              onClick={() => setFilter("all")}
            >
              Toutes
            </button>
            <button
              type="button"
              style={styles.filterBtn(filter === "active")}
              onClick={() => setFilter("active")}
            >
              Actives
            </button>
            <button
              type="button"
              style={styles.filterBtn(filter === "done")}
              onClick={() => setFilter("done")}
            >
              Terminées
            </button>
          </div>

          <button
            type="button"
            style={styles.clearBtn}
            onClick={clearCompleted}
          >
            Effacer terminées
          </button>
        </div>

        {filteredTodos.length === 0 ? (
          <p style={styles.empty}>Aucune tâche ici. Ajoute quelque chose ✍️</p>
        ) : (
          <ul style={styles.list}>
            {filteredTodos.map((todo) => (
              <li key={todo.id} style={styles.item}>
                <div style={styles.left}>
                  <input
                    type="checkbox"
                    style={styles.checkbox}
                    checked={todo.done}
                    onChange={() => toggleTodo(todo.id)}
                  />
                  <span style={styles.text(todo.done)}>{todo.text}</span>
                </div>

                <button
                  style={styles.deleteBtn}
                  onClick={() => deleteTodo(todo.id)}
                >
                  ✕
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ToDoList;
