import React, { useEffect, useState } from "react";
import api from "../api/axios";
import TaskItem from "../components/TaskItem.jsx";

const TodoList = ({ onTasksChange }) => {
  const [tasks, setTasks] = useState([]);
  const [newTitle, setNewTitle] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const fetchTasks = async () => {
    try {
      const { data } = await api.get("/tasks");
      setTasks(data);
      onTasksChange?.(data.length);
    } catch (err) {
      setError(
        err.response?.data?.message || "Erreur lors du chargement des tâches",
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    try {
      const { data } = await api.post("/tasks", { title: newTitle.trim() });
      const updated = [data, ...tasks];
      setTasks(updated);
      onTasksChange?.(updated.length);
      setNewTitle("");
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de l'ajout");
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/tasks/${id}`);
      const updated = tasks.filter((t) => t._id !== id);
      setTasks(updated);
      onTasksChange?.(updated.length);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la suppression");
    }
  };

  const handleToggle = async (id) => {
    try {
      const { data } = await api.put(`/tasks/${id}/toggle`);
      setTasks(tasks.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la mise à jour");
    }
  };

  const handleEdit = async (id, newTitle) => {
    try {
      const { data } = await api.put(`/tasks/${id}`, { title: newTitle });
      setTasks(tasks.map((t) => (t._id === id ? data : t)));
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la modification");
    }
  };
  // ← AJOUTÉ : Filtrage
  const filteredTasks = tasks.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true;
  });

  const activeCount = tasks.filter((t) => !t.completed).length;
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <div className="flex-1 max-w-3xl mx-auto w-full px-4 py-10">
      <h2 className="text-xl font-bold mb-4">Ma To-Do List</h2>

      {error && <div className="alert alert-error mb-4 text-sm">{error}</div>}

      <form onSubmit={handleAdd} className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Nouvelle tâche"
          className="input input-bordered flex-1"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button type="submit" className="btn btn-primary">
          Ajouter
        </button>
      </form>

      <div className="flex gap-2 mb-6 justify-center">
        <button
          onClick={() => setFilter("all")}
          className={`btn btn-sm ${filter === "all" ? "btn-primary" : "btn-ghost"}`}
        >
          Toutes ({tasks.length})
        </button>
        <button
          onClick={() => setFilter("active")}
          className={`btn btn-sm ${filter === "active" ? "btn-primary" : "btn-ghost"}`}
        >
          Actives ({activeCount})
        </button>
        <button
          onClick={() => setFilter("completed")}
          className={`btn btn-sm ${filter === "completed" ? "btn-primary" : "btn-ghost"}`}
        >
          Complétées ({completedCount})
        </button>
      </div>

      {loading ? (
        <p className="opacity-60 text-sm">Chargement...</p>
      ) : filteredTasks.length === 0 ? (
        <p className="opacity-60 text-sm">
          {filter === "completed"
            ? "Aucune tâche complétée."
            : filter === "active"
              ? "Aucune tâche active. "
              : "Aucune tâche pour le moment."}
        </p>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <TaskItem
              key={task._id}
              task={task}
              onDelete={handleDelete}
              onToggle={handleToggle}
              onEdit={handleEdit}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TodoList;
