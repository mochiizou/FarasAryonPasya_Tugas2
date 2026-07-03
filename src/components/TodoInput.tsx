import { useState } from 'react';

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (inputValue.trim() === '') return;

    onAdd(inputValue);
    setInputValue('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex gap-4 mt-8"
    >
      <input
        type="text"
        className="
          flex-1
          bg-white/70 backdrop-blur-md
          border-2 border-sky-200
          rounded-full
          px-6 py-3
          text-slate-700
          placeholder:text-slate-400
          shadow-lg shadow-sky-100/40
          focus:outline-none
          focus:border-sky-400
          focus:ring-4
          focus:ring-sky-200/40
          transition-all
        "
        placeholder="Register a new guild quest..."
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <button
        type="submit"
        className="
          px-7 py-3
          rounded-full
          font-bold
          text-white
          bg-gradient-to-r
          from-sky-400
          via-blue-500
          to-indigo-500
          hover:from-sky-300
          hover:via-blue-400
          hover:to-indigo-400
          shadow-lg
          shadow-sky-300/40
          hover:scale-105
          active:scale-95
          transition-all
          border border-sky-200
        "
      >
        Accept Quest ✦
      </button>
    </form>
  );
}