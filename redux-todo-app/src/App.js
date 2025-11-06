import React from "react";
import AddTask from "./components/AddTask";
import TaskList from "./components/TaskList";
import Filter from "./components/Filter";


function App() {
  
  return (
    <div style={{ maxWidth: 800, margin: "40px auto", padding: 20 }}>
      <h1 style={{ textAlign: "center", color: "white"}}>📝 Redux ToDo</h1>
      <AddTask/>
      <Filter/>
      <TaskList/>
    </div>
  );
}

export default App;
