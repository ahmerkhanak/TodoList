import React from "react";
import "./TodoList.css";

function TodoList() {
  var stateArray = React.useState("");
  var inputValue = stateArray[0];
  var setInputValue = stateArray[1];

  var listArray = React.useState([]);
  var todos = listArray[0];
  var setTodos = listArray[1];

  function handleChange(event) {
    setInputValue(event.target.value);
  }

  function addTodo() {
    if (inputValue.trim() === "") return;
    var newList = todos.concat([inputValue]);
    setTodos(newList);
    setInputValue("");
  }

  function deleteTodo(indexToDelete) {
    var newList = [];

    for (var i = 0; i < todos.length; i++) {
      if (i !== indexToDelete) {
        newList.push(todos[i]);
      }
    }
    setTodos(newList);
  }

  return (
    <div className="container">
      <h1>Todo List</h1>
      <div className="input-area">
        <input
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder="Enter your task!"
        />
        <button onClick={addTodo}>Add Task</button>
      </div>

      <ul>
        {todos.map(function (todo, index) {
          return (
            <li key={index}>
              <span>{todo}</span>
              <button onClick={function () { deleteTodo(index); }}>Delete</button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default TodoList;
