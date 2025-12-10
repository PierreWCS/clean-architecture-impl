import { TodoList } from "./presentation/pages/TodoList";

function App() {
  return (
    <div>
      <div className="bg-neutral-100 p-4">
        <h1 className="text-2xl font-semibold">Clean archi implementation</h1>
      </div>

      <TodoList />
    </div>
  );
}

export default App;
