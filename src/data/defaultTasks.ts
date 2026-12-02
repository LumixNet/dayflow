import { toDateKey } from '../lib/date'
import type { Task } from '../types/task'

function createDefaultTask(
  title: string,
  completed: boolean,
  dueDate: Date,
  index: number,
): Task {
  return {
    id: `dayflow-demo-${dueDate.getTime()}-${index}`,
    title,
    completed,
    dueDate: toDateKey(dueDate),
    createdAt: new Date().toISOString(),
  }
}

export function createDefaultTasks(): Task[] {
  const today = new Date()
  const tomorrow = new Date(today.getFullYear(), today.getMonth(), today.getDate() + 1)

  return [
    createDefaultTask('Изучить TypeScript', true, today, 1),
    createDefaultTask('Сделать тестовое задание', true, today, 2),
    createDefaultTask('Подготовить README', true, today, 3),
    createDefaultTask('Опубликовать проект на GitHub', false, tomorrow, 4),
    createDefaultTask('Проверить адаптивность', false, tomorrow, 5),
  ]
}
