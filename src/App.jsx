import { useState, useEffect } from 'react';
import { Trash2 } from 'lucide-react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([
    { id: '1', text: 'Do coding challenges', active: true },
    { id: '2', text: 'Do coding challenges', active: true },
    { id: '3', text: 'Do coding challenges', active: false }
  ]);
  const [activeTab, setActiveTab] = useState('All');
  const [inputValue, setInputValue] = useState('');

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    const newTask = {
      id: Date.now().toString(),
      text: inputValue.trim(),
      active: true, // true means not completed
    };
    setTasks([...tasks, newTask]);
    setInputValue('');
  };

  const toggleTaskStatus = (id) => {
    setTasks(
      tasks.map((task) => {
        if (task.id === id) {
          return { ...task, active: !task.active };
        }
        return task;
      })
    );
  };

  const deleteTask = (id) => {
    setTasks(tasks.filter((task) => task.id !== id));
  };

  const deleteAllCompleted = () => {
    setTasks(tasks.filter((task) => task.active === true));
  };

  const filteredTasks = tasks.filter((task) => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Active') return task.active === true;
    if (activeTab === 'Completed') return task.active === false;
    return true;
  });

  return (
    <div className="container">
      <h1 className="title">#todo</h1>
      
      <div className="tabs">
        {['All', 'Active', 'Completed'].map((tab) => (
          <div
            key={tab}
            className={`tab ${activeTab === tab ? 'active' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            <span className="tab-text">
              {tab}
              {activeTab === tab && <div className="tab-indicator" />}
            </span>
          </div>
        ))}
      </div>

      <div className="content">
        {(activeTab === 'All' || activeTab === 'Active') && (
          <form className="add-task-form" onSubmit={handleAddTask}>
            <input
              type="text"
              placeholder="add details"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              className="add-input"
            />
            <button type="submit" className="add-button">
              Add
            </button>
          </form>
        )}

        <ul className="task-list">
          {filteredTasks.length === 0 && (
            <li style={{ textAlign: 'center', color: '#828282', marginTop: '20px' }}>
              Không có dữ liệu (No tasks). Hãy gõ vào ô phía trên để thêm mới nhé!
            </li>
          )}
          {filteredTasks.map((task) => (
            <li key={task.id} className="task-item">
              <label className={`task-label ${!task.active ? 'completed' : ''}`}>
                <input
                  type="checkbox"
                  checked={!task.active}
                  onChange={() => toggleTaskStatus(task.id)}
                  className="task-checkbox"
                />
                <span className="task-text">{task.text}</span>
              </label>
              
              {activeTab === 'Completed' && (
                <button
                  className="delete-button"
                  onClick={() => deleteTask(task.id)}
                >
                  <Trash2 size={18} />
                </button>
              )}
            </li>
          ))}
        </ul>

        {activeTab === 'Completed' && tasks.some((t) => !t.active) && (
          <div className="delete-all-container">
            <button className="delete-all-button" onClick={deleteAllCompleted}>
              <Trash2 size={16} /> delete all
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
