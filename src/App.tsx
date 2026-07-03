import { useEffect, useState } from "react";
import Header from "./components/Header";
import TodoInput from "./components/TodoInput";
import TodoItem from "./components/TodoItem";
import backgroundImage from "./assets/frieren.jpeg";

export interface Todo {
  id: number;
  text: string;
  isCompleted: boolean;
}

export default function App() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem("guild-quests");
    return saved ? JSON.parse(saved) : [];
  });

  const incompleteCount = todos.filter(
    (todo) => !todo.isCompleted
  ).length;

  useEffect(() => {
    document.title = `🪻 ${incompleteCount} Active Quest`;
  }, [incompleteCount]);

  useEffect(() => {
    localStorage.setItem("guild-quests", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (text: string) => {
    setTodos((prev) => [
      ...prev,
      {
        id: Date.now(),
        text,
        isCompleted: false,
      },
    ]);
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? {
              ...todo,
              isCompleted: !todo.isCompleted,
            }
          : todo
      )
    );
  };

  const editTodo = (id: number, newText: string) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id
          ? { ...todo, text: newText }
          : todo
      )
    );
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-fixed relative"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-slate-900/55 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 flex min-h-screen items-center justify-center p-6">
        <div className="w-full max-w-3xl rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl p-8 shadow-2xl">

          <Header incompleteCount={incompleteCount} />

          <div className="mt-8">
            <TodoInput onAdd={addTodo} />
          </div>

          <div className="mt-8 space-y-4">
            {todos.length === 0 ? (
              <div className="py-16 text-center text-white">
                <div className="text-6xl">📜</div>

                <h2 className="mt-4 text-2xl font-bold">
                  Guild Board is Empty
                </h2>

                <p className="mt-2 text-sky-100">
                  Accept your first quest.
                </p>
              </div>
            ) : (
              todos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onToggle={toggleTodo}
                  onDelete={deleteTodo}
                  onEdit={editTodo}
                />
              ))
            )}
          </div>

          <footer className="mt-10 border-t border-white/20 pt-6 text-center text-sky-100">
            <p>❀ ✦ 🪻 ✦ ❀</p>

            <p className="mt-2 text-xs tracking-[0.3em] uppercase">
              Northern Adventurer Guild
            </p>
          </footer>

        </div>
      </div>
    </div>
  );
}