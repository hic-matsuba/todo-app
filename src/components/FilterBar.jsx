export const FILTERS = ['all', 'active', 'completed']
const FILTER_LABELS = { all: 'すべて', active: '未完了', completed: '完了済み' }

export default function FilterBar({ filter, onChange, activeCount, completedCount, onClearCompleted, onToggleAll, total }) {
  return (
    <div className="filter-bar">
      <div className="filter-left">
        {total > 0 && (
          <button className="toggle-all-btn" onClick={onToggleAll} title="すべて切替">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <polyline points="2,8 6,12 14,4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        )}
        <span className="count-badge">{activeCount} 件残り</span>
      </div>
      <div className="filter-tabs">
        {FILTERS.map(f => (
          <button
            key={f}
            className={`filter-tab ${filter === f ? 'active' : ''}`}
            onClick={() => onChange(f)}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>
      <div className="filter-right">
        {completedCount > 0 && (
          <button className="clear-btn" onClick={onClearCompleted}>
            完了を削除
          </button>
        )}
      </div>
    </div>
  )
}
