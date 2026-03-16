import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";
import { addTodo, deleteTodo } from "./todoSlice";

const Todo = () => {

  const [text, setText] = useState("");

  const todos = useSelector((state: RootState) => state.todos.todos);

  const dispatch = useDispatch();

  return (
    <div>

      <h2>Todo List</h2>

      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        onClick={() => {
          dispatch(addTodo(text));
          setText("");
        }}
      >
        Add
      </button>

      {todos.map((todo) => (
        <div key={todo.id}>
          {todo.text}

          <button onClick={() => dispatch(deleteTodo(todo.id))}>
            Delete
          </button>
        </div>
      ))}

    </div>
  );
};

export default Todo;