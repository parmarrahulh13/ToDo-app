import { useEffect, useState } from "react";
import "./Logic.css";

function Logic() {

  const [task, setTask] = useState("");

  const [todos, setTodos] = useState(() => {
    const savedTodos = localStorage.getItem("todos");

    return savedTodos
      ? JSON.parse(savedTodos)
      : [
          {
            id: 1,
            title: "FINALIZE BAUHAUS EXHIBIT LAYOUT",
            category: "HIGH PRIORITY",
            completed: false,
          },
          {
            id: 2,
            title: "REVIEW HELVETICA DOCUMENTATION",
            category: "MAINTENANCE",
            completed: false,
          },
        ];
  });

  const [filter, setFilter] = useState("all");

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
  


  // =========================
  // ADD TODO
  // =========================

  function addTask(e) {
    e.preventDefault();

    if (task.trim() === "") return;

    const newTodo = {
      id: Date.now(),
      title: task.toUpperCase(),
      category: "NEW TASK",
      completed: false,
    };

    setTodos([...todos, newTodo]);

    setTask("");
  }


  // =========================
  // COMPLETE TODO
  // =========================

  function toggleTask(id) {

    setTodos(
      todos.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              completed: !todo.completed,
            }
          : todo
      )
    );

  }
// DELETE TODO
function deleteTask(id) {
  setTodos(
    todos.filter((todo) => todo.id !== id)
  );
}


// EDIT TODO
function editTask(id) {
  const newTitle = prompt("Edit your task:");

  if (!newTitle || newTitle.trim() === "") return;

  setTodos(
    todos.map((todo) =>
      todo.id === id
        ? {
            ...todo,
            title: newTitle.toUpperCase(),
          }
        : todo
    )
  );
}

  // =========================
  // DELETE COMPLETED
  // =========================

  function clearCompleted() {

    setTodos(
      todos.filter((todo) => !todo.completed)
    );

  }


  // =========================
  // FILTER
  // =========================

  const filteredTodos = todos.filter((todo) => {

    if (filter === "active") {
      return !todo.completed;
    }

    if (filter === "completed") {
      return todo.completed;
    }

    return true;

  });


  // =========================
  // COUNTS
  // =========================

  const activeCount = todos.filter(
    (todo) => !todo.completed
  ).length;

  const completedCount = todos.filter(
    (todo) => todo.completed
  ).length;


  // =========================
  // UI
  // =========================

  return (

    <main className="todo-page">

      {/* HEADER */}

      <header className="header">

        <h1>
          TODAY<span>.</span>
        </h1>

        <div className="stats">
          <p>
            ({String(activeCount).padStart(2, "0")}) ACTIVE
          </p>

          <p>
            ({String(completedCount).padStart(2, "0")}) COMPLETE
          </p>
        </div>

      </header>


      {/* ADD TASK */}

      <form
        className="add-task"
        onSubmit={addTask}
      >

        <input
          type="text"
          placeholder="ADD NEW TASK..."
          value={task}
          onChange={(e) => setTask(e.target.value)}
        />

        <button type="submit">
          ADD
        </button>

      </form>


      {/* TODO LIST */}

      <section className="todo-list">

        {filteredTodos.map((todo, index) => (

          <div
            className={`todo-item ${
              todo.completed ? "completed" : ""
            }`}
            key={todo.id}
          >

            <button
              className="checkbox"
              onClick={() => toggleTask(todo.id)}
            >
              {todo.completed ? "✓" : ""}
            </button>


          <div className="todo-content">

  <div className="todo-title">

    <span className="project-number">
      PR-{String(index + 1).padStart(2, "0")}
    </span>

    <h2>
      {todo.title}
    </h2>

  </div>

  <p>
    ({todo.completed ? "C" : "A"})
    {" "}
    {todo.category}
  </p>

</div>

<div className="todo-actions">

  <button onClick={() => editTask(todo.id)}>
    EDIT
  </button>

  <button onClick={() => deleteTask(todo.id)}>
    DELETE
  </button>

</div>

          </div>

        ))}

      </section>


      {/* FOOTER */}

      <footer className="footer">

        <div className="filters">

          <button
            className={
              filter === "all"
                ? "active-filter"
                : ""
            }
            onClick={() => setFilter("all")}
          >
            ALL ITEMS
          </button>

          <button
            className={
              filter === "active"
                ? "active-filter"
                : ""
            }
            onClick={() => setFilter("active")}
          >
            ACTIVE
          </button>

          <button
            className={
              filter === "completed"
                ? "active-filter"
                : ""
            }
            onClick={() => setFilter("completed")}
          >
            COMPLETED
          </button>

        </div>


        <button
          className="clear-button"
          onClick={clearCompleted}
        >
          CLEAR ALL COMPLETED
        </button>

      </footer>

    </main>

  );
}

export default Logic;