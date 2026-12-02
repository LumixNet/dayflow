import { formatLongDate } from '../lib/date'
import type { Task } from '../types/task'
import { Icon } from './Icon'

type TodayCardProps = {
  tasks: Task[]
  onToggle: (taskId: string) => void
}

export function TodayCard({ tasks, onToggle }: TodayCardProps) {
  return (
    <section className="today-card" aria-labelledby="today-title">
      <div className="today-card-header">
        <div>
          <h2 id="today-title">Сегодня</h2>
          <p>{formatLongDate(new Date())}</p>
        </div>
        <span className="target-icon">
          <Icon name="target" />
        </span>
      </div>

      {tasks.length > 0 ? (
        <ul className="today-list">
          {tasks.map((task) => {
            const checkboxId = `today-task-${task.id}`

            return (
              <li className={`today-task${task.completed ? ' is-completed' : ''}`} key={task.id}>
                <label className="task-check" htmlFor={checkboxId}>
                  <input
                    id={checkboxId}
                    type="checkbox"
                    checked={task.completed}
                    onChange={() => onToggle(task.id)}
                    aria-label={`Изменить статус задачи «${task.title}»`}
                  />
                  <span className="check-control">
                    <Icon name="check" />
                  </span>
                </label>
                <span className="today-task-title" title={task.title}>
                  {task.title}
                </span>
              </li>
            )
          })}
        </ul>
      ) : (
        <p className="today-empty">На сегодня задач нет. Новые задачи появятся здесь автоматически.</p>
      )}
    </section>
  )
}
