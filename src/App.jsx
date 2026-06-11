import './App.css'
import { useState } from 'react'

function App() {
  const [task, setTask] = useState('')
  const [tasks, setTasks] = useState([
  { name: 'Learn React', status: 'To Do' },
  { name: 'Build MERN Project', status: 'In Progress' },
  { name: 'Submit ScholarX Project', status: 'Completed' }
])

  const addTask = () => {
    if (task !== '') {
      setTasks([
  ...tasks,
  {
    name: task,
    status: "To Do"
  }
])
      setTask('')
    }
  }
  const completeTask = (index) => {
  const updatedTasks = [...tasks]

  updatedTasks[index] = {
    ...updatedTasks[index],
    status: "Completed"
  }

  setTasks(updatedTasks)
}

  return (
    <div className="container">
      <h1>Task Management Dashboard</h1>

      <input
        type="text"
        placeholder="Enter task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <div className="button-group">
  <button onClick={addTask}>
    Add Task
  </button>

  <button
    className="clear-btn"
    onClick={() => {
      if (window.confirm("Are you sure?")) {
        setTasks([])
      }
    }}
  >
    Clear All
  </button>
</div>



      <h2>Task List</h2>
      <p>Total Tasks: {tasks.length}</p>

      <ul>
  {tasks.map((item, index) => (
    <li key={index}>
     <span
  className={
    item.status === "Completed"
      ? "completed"
      : item.status === "In Progress"
      ? "progress"
      : "todo"
  }
>
  📌 {item.name} - {item.status}
</span>

   {item.status !== "Completed" && (
  <button onClick={() => completeTask(index)}>
    Complete
  </button>
)}
      <button
      className="delete-btn"
        onClick={() => {
          setTasks(tasks.filter((_, i) => i !== index))
        }}
      >
        Delete
      </button>
    </li>
  ))}
</ul>
    </div>
  )
}

export default App