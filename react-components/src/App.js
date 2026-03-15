import Column from "./components/Column";
import "./index.css";
import {useState, useEffect} from "react";
import Header from "./components/Header";

const initialTasks = [
  {id:1, title:"Design the logo", tag:"Design", column:"todo"},
  {id:2, title:"Write landing copy", tag:"Content", column:"todo"},
  {id:3, title:"Fix login bug", tag:"Dev", column:"inprogress"},
  {id:4, title:"Deploy to staging", tag:"Dev", column:"done"}
]

const savedTasks = localStorage.getItem("tasks");
const startingTasks = savedTasks ? JSON.parse(savedTasks) : initialTasks; 

function App(){
  const [tasks, setTasks] = useState(startingTasks);

  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  function addTask (columnId, title) {
    const newTask = {
      id: Date.now(),
      title: title,
      column: columnId,
    };
    setTasks([...tasks, newTask]);
  }

  function moveTask(taskId, newColumn) {
    setTasks(tasks.map((task) =>
      task.id === taskId ? {...task, column: newColumn} : task
    ));
  }

  function deleteTask(taskId) {
    setTasks(tasks.filter((task) => task.id !== taskId));
  }

  function updateDescription(taskId, description) {
    setTasks(tasks.map((task) =>
      task.id === taskId ? { ...task, description: description } : task
    ));
  }

  return (
    <div>
      <Header />
      <div className="board">
        <Column 
        title="To Do"
        tasks={tasks.filter((t) => t.column === "todo")}
        columnId="todo"
        onAddTask={addTask}
        onMoveTask={moveTask}
        onDeleteTask={deleteTask}
        onUpdateDescription={updateDescription}
        />
        <Column
        title = "In Progress"
        tasks={tasks.filter((t) => t.column === "inprogress")}
        columnId="inprogress"
        onAddTask={addTask}
        onMoveTask={moveTask}
        onDeleteTask={deleteTask}
        onUpdateDescription={updateDescription}
        />
        <Column
        title = "Done"
        tasks = {tasks.filter((t) => t.column === "done")}
        columnId="done"
        isDoneColumn={true}
        onAddTask={addTask}
        onMoveTask={moveTask}
        onDeleteTask={deleteTask}
        onUpdateDescription={updateDescription}
        />
      </div>
    </div>
  );
}

export default App;
