import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addTodo, toggleTodo, deleteTodo } from './store/todosSlice';

function App() {
  const todos = useSelector(state => state.todos);
  const dispatch = useDispatch();
  const [input, setInput] = useState('');

  const handleAdd = () => {
    if (input.trim() === '') return;
    dispatch(addTodo(input));
    setInput('');
  };

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center pt-10 px-4">
      <h1 className="text-3xl font-bold mb-6">Todo List</h1>

      <div className="flex w-full max-w-md mb-6">
        <input
          type="text"
          placeholder="Add new task..."
          value={input}
          onChange={e => setInput(e.target.value)}
          className="flex-grow px-4 py-2 border border-gray-300 rounded-l-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <button
          onClick={handleAdd}
          className="px-4 bg-indigo-600 text-white rounded-r-md hover:bg-indigo-700"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-md bg-white rounded shadow divide-y divide-gray-200">
        {todos.length === 0 && (
          <li className="p-4 text-center text-gray-400">No tasks added</li>
        )}
        {todos.map(todo => (
          <li
            key={todo.id}
            className="flex items-center justify-between p-4 hover:bg-gray-50"
          >
            <label className="flex items-center space-x-3 cursor-pointer">
              <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => dispatch(toggleTodo(todo.id))}
                className="form-checkbox h-5 w-5 text-indigo-600"
              />
              <span
                className={`select-none ${
                  todo.completed ? 'line-through text-gray-400' : ''
                }`}
              >
                {todo.text}
              </span>
            </label>
            <button
              onClick={() => dispatch(deleteTodo(todo.id))}
              className="text-red-600 hover:text-red-800 font-bold"
              aria-label={`Delete ${todo.text}`}
            >
              &times;
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
