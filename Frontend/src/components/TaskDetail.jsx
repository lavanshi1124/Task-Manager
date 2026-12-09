function TaskDetail({ task, onClose, onEdit, onDelete, onToggle }) {
    const dueDate = task.dueDate
        ? new Date(task.dueDate).toLocaleDateString(undefined, {
              year: "numeric",
              month: "long",
              day: "numeric"
          })
        : "No due date";

    return (
        <section className="task-detail-screen" role="dialog" aria-modal="true" aria-labelledby="detail-title">
            <div className="task-detail-header">
                <button type="button" className="back-button" onClick={onClose}>
                    <span aria-hidden="true">&larr;</span> All tasks
                </button>
                <span className={`detail-status ${task.completed ? "is-complete" : ""}`}>
                    {task.completed ? "Completed" : "In progress"}
                </span>
            </div>

            <div className="task-detail-content">
                <span className={`priority ${task.priority}`}>{task.priority} priority</span>
                <h2 id="detail-title">{task.tittle}</h2>

                <div className="detail-meta">
                    <span>Due date</span>
                    <strong>{dueDate}</strong>
                </div>

                <div className="detail-description">
                    <h3>Description</h3>
                    <p>{task.description || "No description has been added."}</p>
                </div>

                <div className="detail-actions">
                    <button type="button" onClick={() => onToggle(task)}>
                        {task.completed ? "Mark as pending" : "Mark as complete"}
                    </button>
                    <button type="button" className="secondary-button" onClick={() => onEdit(task)}>
                        Edit task
                    </button>
                    <button
                        type="button"
                        className="delete-button"
                        onClick={() => onDelete(task._id)}
                    >
                        Delete task
                    </button>
                </div>
            </div>
        </section>
    );
}

export default TaskDetail;
