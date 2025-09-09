import React, { useState } from 'react';
import './TodoInput.css';

function TodoInput({addTodo}) {
    const [text,setText]=useState("");

    function handleAdd(){
        if(text.trim()!==""){
            addTodo(text);
            setText("");
        }
    }

  return (
    <div className='todo-input-container'>
        <input type="text"
         value={text}
         onChange={(e)=>setText(e.target.value)}
         placeholder='enter todo'/>
        <button onClick={handleAdd}>Add</button>
      
    </div>
  )
}

export default TodoInput
