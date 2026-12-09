import { useState } from "react";

function TaskForm({ onAddTask, editingTask, onUpdateTask, onCancelEdit }) {
    const [tittle, setTittle] = useState(editingTask?.tittle || "");
    const [description, setDescription] = useState(editingTask?.description || "");
    const [priority, setPriority] = useState(editingTask?.priority || "medium");
    const [dueDate, setDueDate] = useState(
        editingTask?.dueDate ? editingTask.dueDate.slice(0, 10) : ""
    );

    const resetForm = () => {
        setTittle("");
        setDescription("");
        setPriority("medium");
        setDueDate("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        if (!tittle.trim()) return;

        const taskData = {
            tittle: tittle.trim(),
            description,
            priority,
            dueDate: dueDate || null
        };

        if (editingTask) {
            onUpdateTask(editingTask._id, taskData);
        } else {
            onAddTask(taskData);
        }

        resetForm();
    };

    const handleCancel = () => {
        resetForm();
        onCancelEdit();
    };

    return (
        <form onSubmit={handleSubmit} className="task-form">
            <h2>{editingTask ? "Edit Task" : "Add New Task"}</h2>

            <input
                type="text"
                placeholder="Enter task title"
                value={tittle}
                onChange={(event) => setTittle(event.target.value)}
                required
            />

            <textarea
                placeholder="Enter description"
                value={description}
                onChange={(event) => setDescription(event.target.value)}
            />

            <select value={priority} onChange={(event) => setPriority(event.target.value)}>
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
            </select>

            <input
                type="date"
                value={dueDate}
                onChange={(event) => setDueDate(event.target.value)}
            />

            <div className="form-actions">
                <button type="submit">{editingTask ? "Save Changes" : "Add Task"}</button>
                {editingTask && (
                    <button type="button" className="secondary-button" onClick={handleCancel}>
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default TaskForm;
