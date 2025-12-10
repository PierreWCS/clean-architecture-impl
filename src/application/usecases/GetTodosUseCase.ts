import type { TodoRepository } from "../../domain/repositories/TodoRepository";

export class GetTodosUseCase {
  private todoRepo: TodoRepository;

  constructor(todoRepo: TodoRepository) {
    this.todoRepo = todoRepo;
  }

  async execute() {
    return this.todoRepo.getAll();
  }
}
