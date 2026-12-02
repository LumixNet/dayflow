import type { TaskFilter } from '../types/task'

type TaskFiltersProps = {
  activeFilter: TaskFilter
  onChange: (filter: TaskFilter) => void
}

const filters: Array<{ value: TaskFilter; label: string }> = [
  { value: 'all', label: 'Все задачи' },
  { value: 'active', label: 'Активные' },
  { value: 'completed', label: 'Выполненные' },
]

export function TaskFilters({ activeFilter, onChange }: TaskFiltersProps) {
  return (
    <div className="filter-tabs" role="group" aria-label="Фильтры задач">
      {filters.map((filter) => (
        <button
          className={`filter-button${activeFilter === filter.value ? ' is-active' : ''}`}
          type="button"
          key={filter.value}
          onClick={() => onChange(filter.value)}
          aria-pressed={activeFilter === filter.value}
        >
          {filter.label}
        </button>
      ))}
    </div>
  )
}
