import { useDispatch, useSelector } from "react-redux";
import { useEffect } from "react";
import { fetchUsers } from "./userSlice";
import type { RootState } from "../../app/store";

const Users = () => {

  const dispatch = useDispatch();

  const { users, loading } = useSelector(
    (state: RootState) => state.users
  );

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div>

      <h2>Users</h2>

      {loading && <p>Loading...</p>}

      {users.map((user: any) => (
        <div key={user.id}>{user.name}</div>
      ))}

    </div>
  );
};

export default Users;