import { useState } from "react";
import { deleteTask, updateTask } from "../api/taskService";

const TaskTable = ({ tasks, onTaskDeleted, onTaskUpdated }) => {
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editedTitle, setEditedTitle] = useState("");

  const handleToggleStatus = async (task) => {
    const newStatus = task.status === "done" ? "todo" : "done";
    await updateTask(task._id, { status: newStatus });
    onTaskUpdated();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this task?")) {
      await deleteTask(id);
      onTaskDeleted();
    }
  };

  const handleEditClick = (task) => {
    setEditingTaskId(task._id);
    setEditedTitle(task.title);
  };

  const handleSaveEdit = async (id) => {
    if (!editedTitle.trim()) return;
    await updateTask(id, { title: editedTitle });
    setEditingTaskId(null);
    setEditedTitle("");
    onTaskUpdated();
  };

  const handleCancelEdit = () => {
    setEditingTaskId(null);
    setEditedTitle("");
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left">
        <thead className="bg-slate-50 border-b border-slate-200">
          <tr>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Task</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Priority</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase">Status</th>
            <th className="px-6 py-4 text-xs font-semibold text-slate-500 uppercase text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {tasks.map((task) => (
            <tr key={task._id} className="hover:bg-slate-50/50 transition-colors">
              <td className="px-6 py-4 font-medium">
                {editingTaskId === task._id ? (
                  <input
                    value={editedTitle}
                    onChange={(e) => setEditedTitle(e.target.value)}
                    className="w-full border rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                ) : (
                  <span className={task.status === "done" ? "line-through text-slate-400" : "text-slate-700"}>
                    {task.title}
                  </span>
                )}
              </td>

              <td className="px-6 py-4">
                <span
                  className={`text-[11px] font-bold uppercase px-2 py-1 rounded-md ${
                    task.priority === "high" ? "bg-red-50 text-red-600" : "bg-blue-50 text-blue-600"
                  }`}
                >
                  {task.priority}
                </span>
              </td>

              <td className="px-6 py-4">
                <button
                  onClick={() => handleToggleStatus(task)}
                  className={`text-xs px-3 py-1 rounded-full border transition ${
                    task.status === "done"
                      ? "bg-emerald-500 text-white border-emerald-500"
                      : "bg-white text-slate-600 border-slate-300 hover:border-indigo-500"
                  }`}
                >
                  {task.status === "done" ? "✓ Completed" : "Mark Done"}
                </button>
              </td>

              <td className="px-6 py-4 text-right space-x-3">
                {editingTaskId === task._id ? (
                  <>
                    <button onClick={() => handleSaveEdit(task._id)} className="text-emerald-600 font-medium hover:underline">
                      Save
                    </button>
                    <button onClick={handleCancelEdit} className="text-slate-400 font-medium hover:underline">
                      Cancel
                    </button>
                  </>
                ) : (
                  <>
                    <button onClick={() => handleEditClick(task)} className="text-indigo-500 hover:text-indigo-700 font-medium">
                      Edit
                    </button>
                    <button onClick={() => handleDelete(task._id)} className="text-red-400 hover:text-red-600 font-medium">
                      Delete
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {tasks.length === 0 && (
        <p className="text-center py-10 text-slate-400">No tasks found. Start by adding one!</p>
      )}
    </div>
  );
};

export default TaskTable;
