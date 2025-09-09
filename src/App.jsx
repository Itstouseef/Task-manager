import React, {useState} from "react";
import TaskInput from "./components/TaskInput";
import TodoInput from "./components/TodoInput";
import TodoList from "./components/TodoList";

function App() {
  const [todos,setTodos]= useState([]);


  function addTodo(text){
    const newTodo={id:Date.now(),text:text,completed:false};
    setTodos([...todos,newTodo]);
  }


  function deleteTodo(id){
    const updatedTodos=todos.filter((todo)=>todo.id!==id);
    setTodos(updatedTodos);
  }


  return (
    <div>
      <h1>TODO LIST</h1>
   
      <TodoInput addTodo={addTodo} />
      <TodoList todos={todos} deleteTodo={deleteTodo}/>

    </div>
  );
}

export default App;
