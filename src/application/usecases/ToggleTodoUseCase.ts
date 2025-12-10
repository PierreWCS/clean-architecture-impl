import type { TodoRepository } from "../../domain/repositories/TodoRepository";
import type { Todo } from "../../domain/entities/Todo";

export class ToggleTodoUseCase {
  private todoRepo: TodoRepository;

  constructor(todoRepo: TodoRepository) {
    this.todoRepo = todoRepo;
  }

  async execute(todo: Todo) {
    const updated = todo.toggle();
    await this.todoRepo.save(updated);
  }
}
