import { useEffect, useState } from "react";

import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import SearchBar from "./components/SearchBar";
import FilterBar from "./components/FilterBar";
import TaskDetail from "./components/TaskDetail";

import {
    getTasks,
    createTask,
    updateTask,
    deleteTask
} from "./services/TaskServices";

import "./App.css";

function App() {
    const [tasks, setTasks] = useState([]);
    const [editingTask, setEditingTask] = useState(null);
    const [selectedTask, setSelectedTask] = useState(null);
    const [filter, setFilter] = useState("all");
    const [search, setSearch] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchTasks = async () => {
        try {
            const data = await getTasks();
            setTasks(data.tasks);
            setSelectedTask((currentTask) => {
                if (!currentTask) return null;
                return data.tasks.find((task) => task._id === currentTask._id) || null;
            });
            setError("");
        } catch (fetchError) {
            setError("Unable to fetch tasks.");
            console.error("Unable to fetch tasks:", fetchError);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        let isCurrent = true;

        getTasks()
            .then((data) => {
                if (!isCurrent) return;
                setTasks(data.tasks);
                setError("");
            })
            .catch((fetchError) => {
                if (!isCurrent) return;
                setError("Unable to fetch tasks.");
                console.error("Unable to fetch tasks:", fetchError);
            })
            .finally(() => {
                if (isCurrent) setLoading(false);
            });

        return () => {
            isCurrent = false;
        };
    }, []);

    const handleUpdateTask = async (id, taskData) => {
        try {
            await updateTask(id, taskData);
            setEditingTask(null);
            await fetchTasks();
        } catch (updateError) {
            setError("Unable to update task.");
            console.error("Unable to update task:", updateError);
        }
    };

    const handleAddTask = async (taskData) => {
        try {
            await createTask(taskData);
            await fetchTasks();
        } catch (createError) {
            setError(
                createError.response?.data?.message ||
                    createError.message ||
                    "Unable to add task."
            );
            console.error("Unable to add task:", createError);
        }
    };

    const handleDeleteTask = async (id) => {
        const confirmDelete = window.confirm("Are you sure you want to delete this task?");
        if (!confirmDelete) return;

        try {
            await deleteTask(id);
            await fetchTasks();
        } catch (deleteError) {
            setError("Unable to delete task.");
            console.error("Unable to delete task:", deleteError);
        }
    };

    const handleToggle = async (task) => {
        try {
            await updateTask(task._id, {
                tittle: task.tittle,
                description: task.description,
                priority: task.priority,
                completed: !task.completed,
                dueDate: task.dueDate
            });
            await fetchTasks();
        } catch (updateError) {
            setError("Unable to update task status.");
            console.error("Unable to update task status:", updateError);
        }
    };

    const filteredTasks = tasks.filter((task) => {
        const matchesSearch = (task.tittle || "").toLowerCase().includes(search.toLowerCase());
        const matchesFilter =
            filter === "all" ||
            (filter === "completed" && task.completed) ||
            (filter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    return (
        <div className="app">
            <header className="app-header">
                <h1>My Task Manager</h1>
                <p>Organize your day. Get things done.</p>
            </header>

            <main>
                <TaskForm
                    key={editingTask ? editingTask._id : "new-task"}
                    onAddTask={handleAddTask}
                    editingTask={editingTask}
                    onUpdateTask={handleUpdateTask}
                    onCancelEdit={() => setEditingTask(null)}
                />

                <SearchBar search={search} setSearch={setSearch} />
                <FilterBar filter={filter} setFilter={setFilter} />

                <div className="task-summary">
                    <p>Total: {tasks.length}</p>
                    <p>Completed: {tasks.filter((task) => task.completed).length}</p>
                    <p>Pending: {tasks.filter((task) => !task.completed).length}</p>
                </div>

                {loading ? (
                    <p className="status-message">Loading tasks...</p>
                ) : error ? (
                    <p className="status-message error-message">{error}</p>
                ) : (
                    <TaskList
                        tasks={filteredTasks}
                        onOpen={setSelectedTask}
                        onDelete={handleDeleteTask}
                        onEdit={setEditingTask}
                        onToggle={handleToggle}
                    />
                )}
            </main>

            {selectedTask && (
                <TaskDetail
                    task={selectedTask}
                    onClose={() => setSelectedTask(null)}
                    onEdit={(task) => {
                        setSelectedTask(null);
                        setEditingTask(task);
                    }}
                    onDelete={handleDeleteTask}
                    onToggle={handleToggle}
                />
            )}
        </div>
    );
}

export default App;
