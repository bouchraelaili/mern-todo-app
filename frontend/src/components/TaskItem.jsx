import React, { useState } from "react";
import { Check, X, Pencil, Trash2 } from "lucide-react";

const formatDate = (isoDate) => {
  const d = new Date(isoDate);
  return d.toLocaleDateString("fr-FR");
};

const TaskItem = ({ task, onDelete, onToggle, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleSave = () => {
    if (!editTitle.trim() || editTitle.trim() === task.title) {
      setEditTitle(task.title);
      setIsEditing(false);
      return;
    }
    onEdit(task._id, editTitle.trim());
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditTitle(task.title);
    setIsEditing(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") handleSave();
    if (e.key === "Escape") handleCancel();
  };

  return (
    <div
      className={`flex items-center justify-between bg-base-100 border border-base-200 rounded-xl px-4 py-3 shadow-sm ${task.completed ? "opacity-60" : ""}`}
    >
      <div className="flex items-center gap-3 flex-1">
        <input
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task._id)}
          className="checkbox checkbox-primary checkbox-md"
        />

        <div className="flex-1">
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              className="input input-bordered input-sm w-full"
              autoFocus
            />
          ) : (
            <>
              <p
                className={`font-semibold ${task.completed ? "line-through text-gray-500" : ""}`}
                onDoubleClick={() => setIsEditing(true)}
              >
                {task.title}
              </p>
              <p className="text-xs opacity-60">
                Ajoutée le {formatDate(task.createdAt)}
              </p>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-1 ml-2">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="btn btn-success btn-xs text-white"
            >
              <Check size={14} />
            </button>
            <button onClick={handleCancel} className="btn btn-ghost btn-xs">
              <X size={14} />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="btn btn-ghost btn-xs text-primary"
              title="Modifier"
            >
              <Pencil size={14} />
            </button>
            <button
              onClick={() => onDelete(task._id)}
              className="btn btn-ghost btn-xs text-error"
              title="Supprimer"
            >
              <Trash2 size={14} />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default TaskItem;
