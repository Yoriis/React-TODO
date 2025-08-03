import React, { useState } from 'react';
import { Trash2 } from 'lucide-react';

export default function TodoApp() {
  const [tasks, setTasks] = useState([
    { id: 1, text: 'Make a logo bigger', completed: false },
    { id: 2, text: 'Launch the Beta version', completed: true },
    { id: 3, text: 'Fix the car', completed: false },
    { id: 4, text: 'Make a dinner', completed: false }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [error, setError] = useState('');

  const addTask = () => {
    if (inputValue.trim().length < 5) {
      setError('Task must be minimum 5 characters');
      return;
    }
    
    const newTask = {
      id: Date.now(),
      text: inputValue.trim(),
      completed: false
    };
    
    setTasks([...tasks, newTask]);
    setInputValue('');
    setError('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task => 
      task.id === id ? { ...task, completed: !task.completed } : task
    ));
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
  };

  const handleInputChange = (e) => {
    setInputValue(e.target.value);
    if (error && e.target.value.trim().length >= 5) {
      setError('');
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      addTask();
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-4">
      <div className="max-w-md mx-auto bg-white rounded-lg shadow-sm p-6">
        <div className="mb-6">
          <input
            type="text"
            value={inputValue}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Create new task"
            className="w-full px-4 py-3 bg-gray-100 rounded-lg border-0 focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-700"
          />
          {error && (
            <p className="text-red-500 text-sm mt-2">{error}</p>
          )}
        </div>

        <div className="space-y-3">
          {tasks.map((task) => (
            <div 
              key={task.id} 
              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg group hover:bg-gray-100 transition-colors"
            >
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => toggleTask(task.id)}
                  className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 focus:ring-2"
                />
                <span 
                  className={`${
                    task.completed 
                      ? 'line-through text-gray-500' 
                      : 'text-gray-800'
                  }`}
                >
                  {task.text}
                </span>
              </div>
              
              <button
                onClick={() => deleteTask(task.id)}
                className="text-red-500 hover:text-red-700 p-1 opacity-0 group-hover:opacity-100 transition-opacity"
              >
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
