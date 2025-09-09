import React from "react";

function TodoList({ todos,deleteTodo }) {
  return (
    <div>
      <h2>Your Todos</h2>
      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
             <button onClick={() => deleteTodo(todo.id)}> Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
