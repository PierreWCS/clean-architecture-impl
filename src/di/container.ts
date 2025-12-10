import { TodoRepositoryImpl } from "../infrastructure/repositories/TodoRepositoryImpl";

import { GetTodosUseCase } from "../application/usecases/GetTodosUseCase";
import { ToggleTodoUseCase } from "../application/usecases/ToggleTodoUseCase";

const todoRepository = new TodoRepositoryImpl();

const getTodosUseCase = new GetTodosUseCase(todoRepository);
const toggleTodoUseCase = new ToggleTodoUseCase(todoRepository);

export const container = {
  getTodosUseCase,
  toggleTodoUseCase,
};
