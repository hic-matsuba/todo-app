import TodoItem from './TodoItem.jsx'

export default function TodoList({ todos, filter, onToggle, onDelete, onEdit }) {
  const filtered = todos.filter(todo => {
    if (filter === 'active') return !todo.completed
    if (filter === 'completed') return todo.completed
    return true
  })

  if (filtered.length === 0) {
    const emptyMessages = {
      all: 'タスクがありません。新しいタスクを追加しましょう！',
      active: '未完了のタスクはありません。',
      completed: '完了済みのタスクはありません。',
    }
    return (
      <div className="empty-state">
        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" opacity="0.3">
          <rect x="8" y="8" width="32" height="32" rx="4" stroke="currentColor" strokeWidth="2"/>
          <line x1="16" y1="20" x2="32" y2="20" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          <line x1="16" y1="27" x2="26" y2="27" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        </svg>
        <p>{emptyMessages[filter]}</p>
      </div>
    )
  }

  return (
    <ul className="todo-list">
      {filtered.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </ul>
  )
}
