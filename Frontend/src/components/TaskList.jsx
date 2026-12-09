import TaskItem from "./TaskItem";

function TaskList({ tasks, onOpen, onDelete, onEdit, onToggle }) {

    if (tasks.length === 0) {
        return <p className="empty">No tasks found!</p>;
    }

    return (
        <div className="task-list">

            {tasks.map((task) => (
                <TaskItem
                    key={task._id}
                    task={task}
                    onOpen={onOpen}
                    onDelete={onDelete}
                    onEdit={onEdit}
                    onToggle={onToggle}
                />
            ))}

        </div>
    );
}

export default TaskList;