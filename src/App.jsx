import { useState } from 'react'
import { useTodos } from './hooks/useTodos.js'
import TodoInput from './components/TodoInput.jsx'
import TodoList from './components/TodoList.jsx'
import FilterBar from './components/FilterBar.jsx'

export default function App() {
  const [filter, setFilter] = useState('all')
  const { todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted, toggleAll } = useTodos()

  const activeCount = todos.filter(t => !t.completed).length
  const completedCount = todos.filter(t => t.completed).length

  return (
    <div className="app">
      <div className="card">
        <header className="app-header">
          <div className="header-icon">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <rect width="28" height="28" rx="7" fill="#6366f1"/>
              <polyline points="7,14 11,18 21,9" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h1 className="app-title">TODOアプリ</h1>
        </header>

        <TodoInput onAdd={addTodo} />

        {todos.length > 0 && (
          <FilterBar
            filter={filter}
            onChange={setFilter}
            activeCount={activeCount}
            completedCount={completedCount}
            onClearCompleted={clearCompleted}
            onToggleAll={toggleAll}
            total={todos.length}
          />
        )}

        <TodoList
          todos={todos}
          filter={filter}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
        />

        {todos.length > 0 && (
          <footer className="app-footer">
            <span>{todos.length} 件のタスク ({completedCount} 件完了)</span>
            <span className="hint">ダブルクリックで編集</span>
          </footer>
        )}
      </div>
    </div>
  )
}
