import TaskCard from "./TaskCard";
import {useState} from "react";

function Column ({title, tasks, isDoneColumn, columnId, onAddTask, onMoveTask, onDeleteTask, onUpdateDescription}){

    const [newTitle, setNewTitle] = useState ("");

    function handleAdd(){
        if (!newTitle.trim()) return;
        onAddTask (columnId, newTitle);
        setNewTitle("");
    }

    return (
        <div className="column">
            <h2>{title}</h2>
            {tasks.map((task) => (
                <TaskCard 
                key={task.id} 
                title={task.title} 
                tag={task.tag}
                done={isDoneColumn}
                columnId={columnId}
                onMoveTask={onMoveTask}
                taskId={task.id}
                onDeleteTask={onDeleteTask}
                description={task.description}
                onUpdateDescription={onUpdateDescription}>
                </TaskCard>
            ))}
            <div className="add-task">
                <input
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="Add a task..."
                />
                <button onClick={handleAdd}>+</button>
            </div>
        </div>
    );
}

export default Column;