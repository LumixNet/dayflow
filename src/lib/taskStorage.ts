import { createDefaultTasks } from '../data/defaultTasks'
import type { Task } from '../types/task'

const STORAGE_KEY = 'dayflow.tasks.v1'
const DATE_KEY_PATTERN = /^\d{4}-\d{2}-\d{2}$/

function isTask(value: unknown): value is Task {
  if (!value || typeof value !== 'object') return false

  const task = value as Record<string, unknown>
  return (
    typeof task.id === 'string' &&
    typeof task.title === 'string' &&
    task.title.trim().length > 0 &&
    typeof task.completed === 'boolean' &&
    typeof task.dueDate === 'string' &&
    DATE_KEY_PATTERN.test(task.dueDate) &&
    typeof task.createdAt === 'string'
  )
}

export function loadTasks(): Task[] {
  try {
    const storedValue = localStorage.getItem(STORAGE_KEY)

    if (storedValue === null) {
      return createDefaultTasks()
    }

    const parsedValue: unknown = JSON.parse(storedValue)
    if (!Array.isArray(parsedValue)) return createDefaultTasks()

    return parsedValue.filter(isTask)
  } catch {
    return createDefaultTasks()
  }
}

export function saveTasks(tasks: Task[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  } catch {
    // The UI stays usable when storage is disabled or its quota is exceeded.
  }
}
