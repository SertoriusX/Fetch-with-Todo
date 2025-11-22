import React from 'react'

export default function AddUser({task, handleChange, onSendTask, data, loading, error, onDelete}) {
  return (
    <div>  <h2>Add User</h2>
      <form onSubmit={onSendTask}>
        <input
          type="text"
          name="name"
          value={task.name}
          onChange={handleChange}
          placeholder="Enter username"
          required
        />
        <button type="submit" disabled={loading}>
          {loading ? "Sending..." : "Send"}
        </button>
      </form>



       {loading && <p>Loading users...</p>}
      {error && <p style={{ color: "red" }}>Error: {error.message}</p>}

      <h2>Users</h2>
      <ul>
        {data.map((user) => (
          <li key={user.id}>{user.name} <button onClick={() => onDelete(user)}>X</button></li>
        ))}
      </ul>
</div>
  )
}
