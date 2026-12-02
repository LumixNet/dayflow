export type Task = {
  id: string
  title: string
  completed: boolean
  dueDate: string
  createdAt: string
}

export type TaskFilter = 'all' | 'active' | 'completed'
