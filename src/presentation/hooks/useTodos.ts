import { useEffect, useState } from "react";
import type { Todo } from "../../domain/entities/Todo";
import { container } from "../../di/container";

export const useTodosViewModel = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const load = async () => {
    try {
      setLoading(true);
      const list = await container.getTodosUseCase.execute();
      setTodos(list);
    } catch (e: any) {
      setError(e.message ?? "Erreur lors du chargement");
    } finally {
      setLoading(false);
    }
  };

  const toggle = async (todo: Todo) => {
    try {
      await container.toggleTodoUseCase.execute(todo);
      await load();
    } catch (e: any) {
      setError(e.message ?? "Erreur lors de la mise à jour");
    }
  };

  useEffect(() => {
    void load();
  }, []);

  return { todos, loading, error, load, toggle };
};
