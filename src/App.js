import React, { useState, useEffect } from "react";
import "./App.css";

function Form({ addUser, showError }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!name || !email || !gender) {
      showError("⚠️ Please fill out all fields before adding a user.");
      return;
    }

    addUser({ name, email, gender });
    setName("");
    setEmail("");
    setGender("");
  };

  return (
    <form onSubmit={handleSubmit} className="form-container">
      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <select value={gender} onChange={(e) => setGender(e.target.value)}>
        <option value="">Select Gender</option>
        <option value="Male">Male</option>
        <option value="Female">Female</option>
        <option value="Other">Other</option>
      </select>
      <button type="submit">Add User</button>
    </form>
  );
}

function DisplayUser({ users, deleteUser }) {
  if (users.length === 0) {
    return <p className="no-user">No users added yet.</p>;
  }

  return (
    <ul>
      {users.map((user, index) => (
        <li key={index} className="user-card">
          <p><strong>Name:</strong> {user.name}</p>
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Gender:</strong> {user.gender}</p>
          <button onClick={() => deleteUser(index)} className="delete-btn">
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

function Popup({ message }) {
  return message ? <div className="popup">{message}</div> : null;
}

function App() {
  const [users, setUsers] = useState([]);
  const [popupMessage, setPopupMessage] = useState("");

  const addUser = (user) => {
    setUsers((prevUsers) => [...prevUsers, user]);
  };

  const deleteUser = (index) => {
    setUsers((prevUsers) => prevUsers.filter((_, i) => i !== index));
  };

  const showError = (msg) => {
    setPopupMessage(msg);
    setTimeout(() => setPopupMessage(""), 3000);
  };

  useEffect(() => {
    if (users.length > 0) {
      console.log("Users list updated!", users);
    }
  }, [users]);

  return (
    <div className="app-container">
      <h1>User Info Collector</h1>
      <Form addUser={addUser} showError={showError} />
      <DisplayUser users={users} deleteUser={deleteUser} />
      <Popup message={popupMessage} />
    </div>
  );
}

export default App;
