import type { Todo } from "../../../domain/entities/Todo";

export const TodoCard = ({
  todo,
  onToggle,
}: {
  todo: Todo;
  onToggle: (t: Todo) => void;
}) => (
  <div
    onClick={() => onToggle(todo)}
    className="
      group cursor-pointer p-4 rounded-xl border bg-white
      border-gray-200 shadow-sm hover:border-blue-500 hover:shadow-md 
      transition
    "
  >
    <p
      className={`
        text-base font-medium
        group-hover:text-blue-600
        ${todo.completed ? "line-through text-gray-400" : "text-gray-900"}
      `}
    >
      {todo.title}
    </p>
  </div>
);
