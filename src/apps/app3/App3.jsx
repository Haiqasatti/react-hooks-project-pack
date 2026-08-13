import { useState } from 'react'
import './App3.css'

function App3() {
  // Holds the list of tasks. Each task is an object:
  // { id, text, completed }
  const [tasks, setTasks] = useState([])

  // Holds whatever the user is currently typing
  const [inputValue, setInputValue] = useState('')

  // ---------- ADD TASK ----------
  const handleAddTask = (e) => {
    e.preventDefault() // stop the form from refreshing the page

    const trimmedText = inputValue.trim()
    if (trimmedText === '') return // ignore empty/blank input

    const newTask = {
      id: Date.now(), // simple unique id based on the current timestamp
      text: trimmedText,
      completed: false,
    }

    // Spread syntax: create a NEW array containing all old tasks
    // plus the new one. We never modify "tasks" directly.
    setTasks([...tasks, newTask])
    setInputValue('') // clear the input box after adding
  }

  // ---------- TOGGLE COMPLETE ----------
  const toggleComplete = (id) => {
    setTasks(
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task
      )
    )
  }

  // ---------- DELETE TASK ----------
  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id))
  }

  // ---------- CLEAR COMPLETED ----------
  const clearCompleted = () => {
    setTasks(tasks.filter((task) => !task.completed))
  }

  // ---------- DERIVED VALUES ----------
  // These don't need their own useState — they're calculated
  // fresh from "tasks" on every render.
  const remainingCount = tasks.filter((task) => !task.completed).length
  const hasCompletedTasks = tasks.some((task) => task.completed)

  return (
    <div className="app3">
      <h2>App 3: To-Do List</h2>
      <p className="app3-subtitle">Practicing useState and array methods</p>

      {/* Add task form */}
      <form className="task-form" onSubmit={handleAddTask}>
        <input
          type="text"
          placeholder="What needs to be done?"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      {/* Task list / empty state */}
      {tasks.length === 0 ? (
        <p className="empty-state">No tasks yet. Add one above!</p>
      ) : (
        <ul className="task-list">
          {tasks.map((task) => (
            <li key={task.id} className={task.completed ? 'completed' : ''}>
              <label>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleComplete(task.id)}
                />
                <span>{task.text}</span>
              </label>
              <button
                className="delete-button"
                onClick={() => deleteTask(task.id)}
                aria-label="Delete task"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* Footer: remaining count + clear completed */}
      {tasks.length > 0 && (
        <div className="task-footer">
          <span>{remainingCount} task{remainingCount !== 1 ? 's' : ''} remaining</span>
          <button
            className="clear-button"
            onClick={clearCompleted}
            disabled={!hasCompletedTasks}
          >
            Clear Completed
          </button>
        </div>
      )}
    </div>
  )
}

export default App3