function TaskList({ tasks, deleteTask, toggleTask }) {

  return (
    <div>

      {tasks.map(task => (

        <div key={task.id}>

          <span
            onClick={() => toggleTask(task.id)}
            style={{
              textDecoration: task.completed ? "line-through" : "none",
              cursor: "pointer",
              marginRight: "10px"
            }}
          >
            {task.text}
          </span>

          <button onClick={() => deleteTask(task.id)}>
            Delete
          </button>

        </div>

      ))}

    </div>
  );
}

export default TaskList;
