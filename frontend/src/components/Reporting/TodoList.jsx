import React, { useState, useEffect } from 'react';
const TodoList = () => {
  const [todos, setTodos] = useState(
    JSON.parse(localStorage.getItem('todos')) || []
  );
  const [input, setInput] = useState('');

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = () =>{
    if(input.trim()){
      setTodos([...todos, input]);
      setInput('');
    }
  };

  const removeTodo = (index) =>{
    setTodos(todos.filter((_, i) => i !== index));
  }

  return(
    <div>
      <input 
      value={input}
      onChange={(e) => setInput(e.target.value)}
      placeholder='Add Todo task....'/>
      <button onClick={addTodo}>Add</button>
      <ul>
        {todos.map((todo, i) => (
          <li key={i}>
            {todo} <button onClick={() => removeTodo(i)}>X</button>
          </li>
        ))}
      </ul>
    </div>
  );
}


export default TodoList;