import type { Task, TaskFilter } from '../types/task'
import { EmptyState } from './EmptyState'
import { TaskItem } from './TaskItem'

type TaskListProps = {
  tasks: Task[]
  filter: TaskFilter
  hasAnyTasks: boolean
  onToggle: (taskId: string) => void
  onDelete: (taskId: string) => void
}

export function TaskList({
  tasks,
  filter,
  hasAnyTasks,
  onToggle,
  onDelete,
}: TaskListProps) {
  if (tasks.length === 0) {
    return <EmptyState filter={filter} hasAnyTasks={hasAnyTasks} />
  }

  return (
    <ul className="task-list">
      {tasks.map((task) => (
        <TaskItem task={task} key={task.id} onToggle={onToggle} onDelete={onDelete} />
      ))}
    </ul>
  )
}
