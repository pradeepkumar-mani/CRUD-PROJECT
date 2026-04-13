import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Users.css";
export default function Users() {
  const [users, setUsers] = useState([]);
  const [editUser, setEditUser] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get("http://localhost:3001/users");
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const deleteUser = async (id) => {
    await axios.delete(`http://localhost:3001/users/${id}`);
    fetchUsers();
  };

  const updateUser = async () => {
    await axios.put(
      `http://localhost:3001/users/${editUser.id}`,
      editUser
    );

    setEditUser(null);
    fetchUsers();
  };

  return (
    <div className="users-container">
      <h2>User Dashboard</h2>

      {users.map((user) => (
        <div key={user.id} className="user-card">
          <h4>{user.name}</h4>
          <p>{user.email}</p>

          <button
            className="edit-btn"
            onClick={() => setEditUser(user)}
          >
            Edit
          </button>

          <button
            className="delete-btn"
            onClick={() => deleteUser(user.id)}
          >
            Delete
          </button>
        </div>
      ))}

      {editUser && (
        <div className="edit-card">
          <h3>Edit User</h3>

          <input
            value={editUser.name}
            onChange={(e) =>
              setEditUser({
                ...editUser,
                name: e.target.value,
              })
            }
          />

          <input
            value={editUser.email}
            onChange={(e) =>
              setEditUser({
                ...editUser,
                email: e.target.value,
              })
            }
          />

          <button className="update-btn" onClick={updateUser}>
            Update
          </button>
        </div>
      )}
    </div>
  );
}