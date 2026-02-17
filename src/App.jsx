import { useState } from "react";
import TaskInput from "./components/TaskInput";
import TaskList from "./components/TaskList";
import ThemeToggle from "./components/ThemeToggle";
import TaskSummary from "./components/TaskSummary";

function App() {

  const [tasks, setTasks] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Add Task
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      text: text,
      completed: false
    };
    setTasks([...tasks, newTask]);
  };

  // Delete Task
  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  // Toggle Complete
  const toggleTask = (id) => {
    setTasks(
      tasks.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Toggle Theme
  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div style={{
      backgroundColor: darkMode ? "#222" : "#fff",
      color: darkMode ? "#fff" : "#000",
      minHeight: "100vh",
      padding: "20px"
    }}>

      <h1>Interactive Task Dashboard</h1>

      <ThemeToggle toggleTheme={toggleTheme} />

      <TaskInput addTask={addTask} />

      <TaskSummary tasks={tasks} />

      <TaskList
        tasks={tasks}
        deleteTask={deleteTask}
        toggleTask={toggleTask}
      />

    </div>
  );
}

export default App;
