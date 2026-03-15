import {useState} from "react";

function getNextColumn(columnId) {
    if (columnId === "todo") return "inprogress";
    if (columnId === "inprogress") return "done";
}

function getPrevColumn(columnId) {
    if (columnId === "done") return "inprogress";
    if (columnId === "inprogress") return "todo";
}

function TaskCard ({title, tag, done, taskId, columnId, onMoveTask, onDeleteTask, description, onDeleteDescription, onUpdateDescription}) {
    const [isEditing, setIsEditing] = useState(false);
    const [draft, setDraft] = useState(description || "");

    function handleBlur() {
        setIsEditing(false);
        onUpdateDescription(taskId, draft);
    }

    return (
        <div className={done ? "card card--done" : "card"}>
            <div className="card-header">
                <p>{title}</p>
                {/* Short way of writing {tag ? <span className="tag">{tag}</span> : null} */}
                <button className="delete-btn" onClick={() => onDeleteTask(taskId)}>×</button>
            </div>
            {tag && <span className="tag">{tag}</span>}
            <div className="card-description">
                {isEditing ? (
                <textarea
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    onBlur={handleBlur}
                    autoFocus
                    placeholder="Add a description..."
                />
                ) : (
                <p onClick={() => setIsEditing(true)}>
                    {draft || "Add a description..."}
                </p>
                )}
            </div>
            <div className="card-actions">
                {columnId !== "todo" && (
                    <button onClick={() => onMoveTask(taskId, getPrevColumn(columnId))}>←</button>
                )}
                {columnId !== "done" && (
                    <button onClick={() => onMoveTask(taskId, getNextColumn(columnId))}>→</button>
                )}
            </div>
        </div>
    );
}


export default TaskCard;