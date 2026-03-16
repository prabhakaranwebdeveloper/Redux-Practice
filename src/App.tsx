import Counter from "./features/counter/Counter";
import Todo from "./features/todos/Todo";
import Users from "./features/users/Users";
import '../src/index.css'

function App() {
  return (
    <div className="container">
      <h1>Redux Toolkit Practice</h1>

      <Counter />

      <Todo />

      <Users />
    </div>
  );
}

export default App;
