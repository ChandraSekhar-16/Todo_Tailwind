import { useState } from 'react';
import './App.css'; 

function App() {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState('');

  const addTodo = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
    setInput('');
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 py-10 px-4 flex justify-center items-start selection:bg-purple-300">
      
      {/* Glassmorphism Card */}
      <div className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl w-full max-w-md p-6 sm:p-8 border border-white/20">
        <h1 className="text-3xl font-extrabold text-gray-800 text-center mb-8 tracking-tight">
          My Todo List
        </h1>

        <form onSubmit={addTodo} className="flex gap-2 mb-6">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-400 focus:border-transparent transition-all bg-white/50 text-gray-700 placeholder-gray-400"
          />
          <button
            type="submit"
            className="bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 px-6 rounded-xl shadow-md hover:shadow-xl transform hover:-translate-y-0.5 transition-all duration-200 active:scale-95"
          >
            Add
          </button>
        </form>

        <ul className="space-y-3">
          {todos.length === 0 ? (
            <div className="text-center py-6">
              <p className="text-gray-500 italic">No tasks yet. Add one above!</p>
            </div>
          ) : (
            todos.map((todo) => (
              <li
                key={todo.id}
                className={`group flex items-center justify-between p-4 rounded-xl border transition-all duration-300 ${
                  todo.completed
                    ? 'bg-gray-50/50 border-gray-200 opacity-70'
                    : 'bg-white border-purple-100 shadow-sm hover:shadow-md hover:border-purple-300'
                }`}
              >
                <div className="flex items-center gap-4 overflow-hidden">
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    className="w-5 h-5 text-purple-600 rounded border-gray-300 focus:ring-purple-500 cursor-pointer transition-colors"
                  />
                  <span
                    className={`text-lg truncate transition-all duration-300 ${
                      todo.completed ? 'line-through text-gray-400' : 'text-gray-700 font-medium'
                    }`}
                  >
                    {todo.text}
                  </span>
                </div>
                
                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="text-gray-400 opacity-0 group-hover:opacity-100 hover:text-red-500 p-2 rounded-lg hover:bg-red-50 transition-all duration-200 focus:opacity-100"
                  aria-label="Delete task"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}

export default App;