
import React from "react";
import AddTask from "./features/tasks/AddTask";
import TaskList from "./features/tasks/TaskList";

function App() {
  return (
    <div style={{ margin: "30px" }}>
      <h1>📝 Application ToDo avec Redux</h1>
      <AddTask />
      <TaskList />
    </div>
  );
}

export default App;
