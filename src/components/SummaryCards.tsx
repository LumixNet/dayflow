import { Icon } from './Icon'

type SummaryCardsProps = {
  stats: {
    total: number
    active: number
    completed: number
    progress: number
  }
}

export function SummaryCards({ stats }: SummaryCardsProps) {
  const summaryItems = [
    { label: 'Все задачи', value: stats.total, icon: 'clipboard', tone: 'total' },
    { label: 'Активные', value: stats.active, icon: 'circle', tone: 'active' },
    { label: 'Выполненные', value: stats.completed, icon: 'check', tone: 'completed' },
  ] as const

  return (
    <section className="summary-grid" id="statistics" aria-label="Статистика задач">
      {summaryItems.map((item) => (
        <article className="summary-card" key={item.label}>
          <span className={`summary-icon ${item.tone}`}>
            <Icon name={item.icon} />
          </span>
          <div className="summary-copy">
            <span className="summary-label">{item.label}</span>
            <strong className="summary-value">{item.value}</strong>
          </div>
        </article>
      ))}

      <article className="progress-card">
        <div className="progress-heading">
          <span>Прогресс</span>
          <strong>{stats.progress}%</strong>
        </div>
        <div
          className="progress-track"
          role="progressbar"
          aria-label="Прогресс выполнения задач"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={stats.progress}
        >
          <div className="progress-fill" style={{ width: `${stats.progress}%` }} />
        </div>
        <span className="progress-caption">
          Выполнено {stats.completed} из {stats.total} задач
        </span>
      </article>
    </section>
  )
}
