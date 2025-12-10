export class Todo {
  readonly id: string;
  readonly title: string;
  readonly completed: boolean;

  constructor(id: string, title: string, completed: boolean) {
    this.id = id;
    this.title = title;
    this.completed = completed;
  }

  toggle(): Todo {
    return new Todo(this.id, this.title, !this.completed);
  }
}
