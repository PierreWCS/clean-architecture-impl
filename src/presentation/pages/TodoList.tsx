import { TodoCard } from "../components/Todo/TodoCard";
import { useTodosViewModel } from "../hooks/useTodos";

export const TodoList = () => {
  const { todos, loading } = useTodosViewModel();

  return (
    <div className="px-10 py-8">
      <h1 className="text-3xl font-bold tracking-tight text-gray-900">
        Todo list
      </h1>

      <div className="py-10">
        {loading && (
          <div className="w-6 h-6 border-4 border-gray-300 border-t-blue-500 rounded-full animate-spin" />
        )}

        <div className="gap-4 flex flex-col">
          {todos.map((todo) => (
            <TodoCard key={todo.id} onToggle={() => {}} todo={todo} />
          ))}
        </div>
      </div>
    </div>
  );
};
