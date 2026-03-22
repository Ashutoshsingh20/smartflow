import { useState } from 'react'
import './App.css'

interface Task {
  id: number
  title: string
  completed: boolean
  priority: 'high' | 'medium' | 'low'
  aiSuggested?: boolean
}

function App() {
  const [tasks, setTasks] = useState<Task[]>([
    { id: 1, title: 'Review morning emails', completed: false, priority: 'high', aiSuggested: true },
    { id: 2, title: 'Schedule team meeting', completed: false, priority: 'medium', aiSuggested: true },
    { id: 3, title: 'Prepare presentation', completed: false, priority: 'high', aiSuggested: false }
  ])
  const [newTask, setNewTask] = useState('')
  const [voiceEnabled, setVoiceEnabled] = useState(false)

  const addTask = () => {
    if (newTask.trim()) {
      const task: Task = {
        id: Date.now(),
        title: newTask,
        completed: false,
        priority: 'medium',
        aiSuggested: false
      }
      setTasks([...tasks, task])
      setNewTask('')
    }
  }

  const toggleTask = (id: number) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, completed: !task.completed } : task
    ))
  }

  const deleteTask = (id: number) => {
    setTasks(tasks.filter(task => task.id !== id))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return '#ff4444'
      case 'medium': return '#ffa500'
      case 'low': return '#44ff44'
      default: return '#888'
    }
  }

  const generateAISuggestions = () => {
    const aiTasks: Task[] = [
      { id: Date.now() + 1, title: 'AI suggests: Take a 10-min break', completed: false, priority: 'low', aiSuggested: true },
      { id: Date.now() + 2, title: 'AI suggests: Review project deadlines', completed: false, priority: 'medium', aiSuggested: true }
    ]
    setTasks([...tasks, ...aiTasks])
  }

  return (
    <div className="app">
      <header className="header">
        <div className="header-content">
          <h1>🤖 SmartFlow</h1>
          <p className="tagline">AI-Powered Personal Assistant</p>
        </div>
      </header>

      <div className="container">
        <div className="features-grid">
          <div className="feature-card">
            <span className="feature-icon">🎯</span>
            <h3>Smart Scheduling</h3>
            <p>AI adapts to your routines</p>
          </div>
          <div className="feature-card">
            <span className="feature-icon">🎤</span>
            <h3>Voice Commands</h3>
            <p>Hands-free efficiency</p>
            <button 
              className={`voice-btn ${voiceEnabled ? 'active' : ''}`}
              onClick={() => setVoiceEnabled(!voiceEnabled)}
            >
              {voiceEnabled ? '🔴 Listening...' : '🎤 Enable Voice'}
            </button>
          </div>
          <div className="feature-card">
            <span className="feature-icon">⚡</span>
            <h3>Auto Tasks</h3>
            <p>AI automates repetitive work</p>
            <button className="ai-btn" onClick={generateAISuggestions}>
              ✨ Generate AI Tasks
            </button>
          </div>
        </div>

        <div className="task-section">
          <h2>📋 Your Tasks</h2>
          <div className="task-input-group">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              placeholder="Add a new task..."
              className="task-input"
            />
            <button onClick={addTask} className="add-btn">+ Add</button>
          </div>

          <div className="tasks-list">
            {tasks.map(task => (
              <div key={task.id} className={`task-item ${task.completed ? 'completed' : ''}`}>
                <div className="task-left">
                  <input
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => toggleTask(task.id)}
                    className="task-checkbox"
                  />
                  <span className="task-title">{task.title}</span>
                  {task.aiSuggested && <span className="ai-badge">🤖 AI</span>}
                </div>
                <div className="task-right">
                  <span 
                    className="priority-badge"
                    style={{ backgroundColor: getPriorityColor(task.priority) }}
                  >
                    {task.priority}
                  </span>
                  <button onClick={() => deleteTask(task.id)} className="delete-btn">
                    🗑️
                  </button>
                </div>
              </div>
            ))}
          </div>

          {tasks.length === 0 && (
            <div className="empty-state">
              <p>✨ No tasks yet. Add one to get started!</p>
            </div>
          )}
        </div>

        <div className="stats">
          <div className="stat-card">
            <h4>{tasks.filter(t => !t.completed).length}</h4>
            <p>Active Tasks</p>
          </div>
          <div className="stat-card">
            <h4>{tasks.filter(t => t.completed).length}</h4>
            <p>Completed</p>
          </div>
          <div className="stat-card">
            <h4>{tasks.filter(t => t.aiSuggested).length}</h4>
            <p>AI Suggested</p>
          </div>
        </div>
      </div>

      <footer className="footer">
        <p>Powered by AI • Built in 2026 • SmartFlow</p>
      </footer>
    </div>
  )
}

export default App
