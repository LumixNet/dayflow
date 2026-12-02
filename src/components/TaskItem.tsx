import { formatTaskDate } from '../lib/date'
import type { Task } from '../types/task'
import { Icon } from './Icon'

type TaskItemProps = {
  task: Task
  onToggle: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export function TaskItem({ task, onToggle, onDelete }: TaskItemProps) {
  const checkboxId = `task-${task.id}`

  return (
    <li className={`task-item${task.completed ? ' is-completed' : ''}`}>
      <label className="task-check" htmlFor={checkboxId}>
        <input
          id={checkboxId}
          type="checkbox"
          checked={task.completed}
          onChange={() => onToggle(task.id)}
          aria-label={`Отметить задачу «${task.title}» как ${task.completed ? 'активную' : 'выполненную'}`}
        />
        <span className="check-control">
          <Icon name="check" />
        </span>
      </label>

      <span className="task-title">{task.title}</span>

      <span className="task-date">
        <Icon name="calendar" />
        {formatTaskDate(task.dueDate)}
      </span>

      <button
        className="icon-button"
        type="button"
        onClick={() => onDelete(task.id)}
        aria-label={`Удалить задачу «${task.title}»`}
        title="Удалить задачу"
      >
        <Icon name="trash" />
      </button>
    </li>
  )
}
