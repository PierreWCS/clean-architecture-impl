import { Todo } from "../../domain/entities/Todo";
import type { TodoRepository } from "../../domain/repositories/TodoRepository";
import { apiGet, apiPut } from "../http/apiClient";

export class TodoRepositoryImpl implements TodoRepository {
  async getAll(): Promise<Todo[]> {
    const data = await apiGet("/todos");
    return data.map(
      (item: any) => new Todo(item.id, item.title, item.completed)
    );
  }

  async save(todo: Todo): Promise<void> {
    await apiPut(`/todos/${todo.id}`, {
      id: todo.id,
      title: todo.title,
      completed: todo.completed,
    });
  }
}
