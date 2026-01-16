import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { TodoProvider } from "./context/TodoProvider";

function App() {
  return (
    <div className="flex flex-col justify-center items-center h-screen">
      <section className="bg-gray-500 p-10 rounded-sm h-120 overflow-scroll">
      <h1 className="font-bold mb-5">To do list</h1>
      <TodoProvider >
        <TodoForm />
        <TodoList />
      </TodoProvider>
      </section>
    </div>
  );
}

export default App;
