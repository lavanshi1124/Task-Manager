function TaskItem({ task, onOpen, onDelete, onEdit, onToggle }) {
    return (
        <article className={`task-item ${task.completed ? "completed" : ""}`}>
            <button
                type="button"
                className="task-open"
                onClick={() => onOpen(task)}
                aria-label={`View task: ${task.tittle}`}
            >
                <div className="task-detail">
                    <h3>{task.tittle}</h3>
                    <p className="task-description">{task.description || "No description"}</p>
                    <span className={`priority ${task.priority}`}>
                        {task.priority} priority
                    </span>
                    <span className="task-status">
                        {task.completed ? "Completed" : "Pending"}
                    </span>
                    {task.dueDate && (
                        <p className="task-due-date">
                            Due {new Date(task.dueDate).toLocaleDateString()}
                        </p>
                    )}
                </div>
            </button>

            <div className="task-actions">
                <button type="button" onClick={() => onToggle(task)}>
                    {task.completed ? "Undo" : "Complete"}
                </button>
                <button type="button" onClick={() => onEdit(task)}>
                    Edit
                </button>
                <button type="button" className="delete-button" onClick={() => onDelete(task._id)}>
                    Delete
                </button>
            </div>
        </article>
    );
}

export default TaskItem;
