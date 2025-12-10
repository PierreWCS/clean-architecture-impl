export const wait = (ms: number) =>
  new Promise((resolve) => setTimeout(resolve, ms));

const STORAGE_KEY = "todos";

const readTodos = () => {
  const json = localStorage.getItem(STORAGE_KEY);
  if (!json) return [];
  try {
    return JSON.parse(json);
  } catch {
    return [];
  }
};

const writeTodos = (todos: any[]) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
};

export const apiGet = async (path: string) => {
  await wait(400); // simulate network delay

  if (path === "/todos") {
    let todos = readTodos();

    if (todos.length === 0) {
      todos = [
        { id: "1", title: "Découvrir Clean Architecture", completed: false },
        { id: "2", title: "Coder mon app TODO", completed: true },
      ];
      writeTodos(todos);
    }

    return todos;
  }

  throw new Error(`GET ${path} non supporté`);
};

export const apiPut = async (path: string, body: any) => {
  await wait(400); // simulate network delay

  if (path.startsWith("/todos/")) {
    const id = path.replace("/todos/", "");
    const todos = readTodos();

    const updated = todos.map((t: any) => (t.id === id ? body : t));

    writeTodos(updated);

    return { success: true };
  }

  throw new Error(`PUT ${path} non supporté`);
};
