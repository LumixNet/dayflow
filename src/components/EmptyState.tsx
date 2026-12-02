import type { TaskFilter } from '../types/task'
import { Icon } from './Icon'

type EmptyStateProps = {
  filter: TaskFilter
  hasAnyTasks: boolean
}

const filterMessages: Record<Exclude<TaskFilter, 'all'>, { title: string; text: string }> = {
  active: {
    title: 'Активных задач нет',
    text: 'Все задачи выполнены. Можно добавить новый пункт в план.',
  },
  completed: {
    title: 'Пока ничего не выполнено',
    text: 'Отмечайте готовые задачи — они появятся в этом разделе.',
  },
}

export function EmptyState({ filter, hasAnyTasks }: EmptyStateProps) {
  const message =
    hasAnyTasks && filter !== 'all'
      ? filterMessages[filter]
      : {
          title: 'Список задач пуст',
          text: 'Добавьте первую задачу выше, чтобы начать планировать день.',
        }

  return (
    <div className="empty-state" role="status">
      <div>
        <span className="empty-state-icon">
          <Icon name="clipboard" />
        </span>
        <h2>{message.title}</h2>
        <p>{message.text}</p>
      </div>
    </div>
  )
}
