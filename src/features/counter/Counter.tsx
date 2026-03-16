import { useSelector, useDispatch } from "react-redux";
import type { RootState } from "../../app/store";
import { increment, decrement } from "./counterSlice";

const Counter = () => {

  const count = useSelector((state: RootState) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div>

      <h2>Counter</h2>

      <h1>{count}</h1>

      <button onClick={() => dispatch(increment())}>
        Increment
      </button>

      <button onClick={() => dispatch(decrement())}>
        Decrement
      </button>

    </div>
  );
};

export default Counter;