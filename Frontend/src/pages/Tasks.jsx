// src/pages/Tasks.jsx
import { useState, useEffect, useCallback } from "react";
import TaskForm from "../Components/TaskForm";
import TaskTable from "../Components/TaskTable";
import { getTasks } from "../api/taskService";

const Tasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await getTasks();
      setTasks(data);
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTasks();
  }, [loadTasks]);

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-10">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Task Manager</h1>
          <p className="text-slate-500">Organize your workflow efficiently.</p>
        </header>

        <div className="grid gap-6">
          <section className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
            <h2 className="text-lg font-medium mb-4">Add New Task</h2>
            <TaskForm onTaskAdded={loadTasks} />
          </section>

          <section className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            {loading ? (
              <p className="text-center py-10 text-slate-400">Loading tasks...</p>
            ) : (
              <TaskTable tasks={tasks} onTaskDeleted={loadTasks} onTaskUpdated={loadTasks} />
            )}
          </section>
        </div>
      </div>
    </div>
  );
};

export default Tasks;
