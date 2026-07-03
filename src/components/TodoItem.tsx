import { useState } from 'react';
import type { Todo } from '../App';

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
  onEdit: (id: number, newText: string) => void;
}

export default function TodoItem({
  todo,
  onToggle,
  onDelete,
  onEdit,
}: TodoItemProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);

  const handleSaveEdit = () => {
    if (editText.trim() !== '') {
      onEdit(todo.id, editText);
    }
    setIsEditing(false);
  };

  return (
    <div
      className={`relative flex items-center justify-between p-5 rounded-3xl border transition-all duration-300 backdrop-blur-md
      ${
        todo.isCompleted
          ? 'bg-sky-50/70 border-sky-200 opacity-75'
          : 'bg-white/70 border-sky-200 hover:border-sky-400 hover:shadow-xl hover:shadow-sky-200/30'
      }`}
    >
      {/* Left */}
      <div className="flex items-center gap-4 flex-1">

        {/* Checkbox */}
        <input
          type="checkbox"
          checked={todo.isCompleted}
          onChange={() => onToggle(todo.id)}
          className="w-6 h-6 accent-sky-500 cursor-pointer hover:scale-110 transition-transform"
        />

        {/* Decorative Flower */}
        <span className="text-xl select-none">
          🪻
        </span>

        {isEditing ? (
          <input
            type="text"
            autoFocus
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            onKeyDown={(e) =>
              e.key === 'Enter' && handleSaveEdit()
            }
            className="
              flex-1
              bg-transparent
              border-b-2
              border-sky-400
              px-2 py-1
              text-slate-700
              font-medium
              focus:outline-none
            "
          />
        ) : (
          <span
            className={`flex-1 text-lg font-medium transition-all ${
              todo.isCompleted
                ? 'line-through text-slate-400 italic'
                : 'text-slate-700'
            }`}
          >
            {todo.text}
          </span>
        )}
      </div>

      {/* Right */}
      <div className="flex items-center gap-3 ml-5">

        {isEditing ? (
          <button
            onClick={handleSaveEdit}
            className="
              px-5 py-2
              rounded-full
              bg-gradient-to-r
              from-sky-400
              to-blue-500
              text-white
              font-semibold
              shadow-lg
              shadow-sky-300/40
              hover:scale-105
              transition-all
            "
          >
            Seal Quest ✦
          </button>
        ) : (
          <button
            onClick={() => setIsEditing(true)}
            className="
              px-5 py-2
              rounded-full
              bg-sky-100
              hover:bg-sky-200
              text-sky-700
              font-semibold
              transition-all
              hover:scale-105
            "
          >
            Revise 📜
          </button>
        )}

        <button
          onClick={() => onDelete(todo.id)}
          className="
            px-5 py-2
            rounded-full
            bg-red-50
            border
            border-red-200
            text-red-500
            hover:bg-red-400
            hover:text-white
            hover:border-red-400
            transition-all
            hover:scale-105
          "
        >
          Archive 🍂
        </button>
      </div>

      {/* Soft magical glow */}
      <div className="absolute -z-10 inset-0 rounded-3xl bg-gradient-to-r from-sky-200/10 via-blue-200/10 to-indigo-200/10 blur-xl"></div>
    </div>
  );
}