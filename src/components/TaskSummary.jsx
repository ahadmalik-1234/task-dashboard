function TaskSummary({ tasks }) {

  const total = tasks.length;

  const completed = tasks.filter(
    task => task.completed
  ).length;

  return (
    <div>

      <p>Total Tasks: {total}</p>

      <p>Completed Tasks: {completed}</p>

    </div>
  );
}

export default TaskSummary;
