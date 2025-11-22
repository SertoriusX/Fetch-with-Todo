import React from 'react'

export default function ToDo({ tasks, onSend, handle, datas, oDelete
}) {

  return (
    <div>
      <h2>Add Todo</h2>
      <form onSubmit={onSend}>
        <input
          type="text"
          name="name"
          value={tasks.name}
          onChange={handle}
          placeholder="Enter username"
          required
        />

        <input
          type="text"
          name="label"
          value={tasks.label}
          onChange={handle}
          placeholder="Enter username"
          required
        />
        <button type="submit">Submit</button>
      </form>




      <h2>Users and their Todos</h2>
      <ul>
        {datas.map(user => (
          <li key={user.id || user.name}>
            <strong>{user.name}</strong>
            <ul>
              {user.todos && user.todos.length > 0 ? (
                user.todos.map(todo => (
                  <li key={todo.id}>
                    {todo.label}

                    <button onClick={() => { oDelete(todo.id) }}>X</button>
                  </li>
                ))
              ) : (
                <li>No todos</li>
              )}
            </ul>
          </li>
        ))}
      </ul>


    </div>
  )
}
