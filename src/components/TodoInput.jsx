import { useState } from 'react'

const PRIORITIES = [
  { value: 'low', label: '低', color: '#22c55e' },
  { value: 'medium', label: '中', color: '#f59e0b' },
  { value: 'high', label: '高', color: '#ef4444' },
]

export default function TodoInput({ onAdd }) {
  const [text, setText] = useState('')
  const [priority, setPriority] = useState('medium')

  function handleSubmit(e) {
    e.preventDefault()
    if (!text.trim()) return
    onAdd(text, priority)
    setText('')
  }

  return (
    <form className="todo-input-form" onSubmit={handleSubmit}>
      <div className="input-row">
        <input
          className="todo-input"
          type="text"
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="新しいタスクを入力..."
          autoFocus
        />
        <button className="add-btn" type="submit" disabled={!text.trim()}>
          追加
        </button>
      </div>
      <div className="priority-row">
        <span className="priority-label">優先度:</span>
        {PRIORITIES.map(p => (
          <button
            key={p.value}
            type="button"
            className={`priority-btn ${priority === p.value ? 'active' : ''}`}
            style={{ '--priority-color': p.color }}
            onClick={() => setPriority(p.value)}
          >
            {p.label}
          </button>
        ))}
      </div>
    </form>
  )
}
