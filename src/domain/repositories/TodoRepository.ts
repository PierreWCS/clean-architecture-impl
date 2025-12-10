import { Todo } from "../entities/Todo";

export interface TodoRepository {
  getAll(): Promise<Todo[]>;
  save(todo: Todo): Promise<void>;
}
