import { useEffect, useMemo, useState } from 'react'
import './App.css'
import { Calendar } from './components/Calendar'
import { Header } from './components/Header'
import { Sidebar } from './components/Sidebar'
import { SummaryCards } from './components/SummaryCards'
import { TaskFilters } from './components/TaskFilters'
import { TaskForm } from './components/TaskForm'
import { TaskList } from './components/TaskList'
import { TodayCard } from './components/TodayCard'
import { toDateKey } from './lib/date'
import { loadTasks, saveTasks } from './lib/taskStorage'
import type { Task, TaskFilter } from './types/task'

function createTask(title: string): Task {
  const now = new Date()

  return {
    id: crypto.randomUUID(),
    title,
    completed: false,
    dueDate: toDateKey(now),
    createdAt: now.toISOString(),
  }
}

function App() {
  const [tasks, setTasks] = useState<Task[]>(loadTasks)
  const [filter, setFilter] = useState<TaskFilter>('all')
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [calendarDate, setCalendarDate] = useState(() => {
    const today = new Date()
    return new Date(today.getFullYear(), today.getMonth(), 1)
  })

  useEffect(() => {
    saveTasks(tasks)
  }, [tasks])

  const stats = useMemo(() => {
    const completed = tasks.filter((task) => task.completed).length
    const active = tasks.length - completed
    const progress = tasks.length === 0 ? 0 : Math.round((completed / tasks.length) * 100)

    return { total: tasks.length, active, completed, progress }
  }, [tasks])

  const filteredTasks = useMemo(() => {
    if (filter === 'active') return tasks.filter((task) => !task.completed)
    if (filter === 'completed') return tasks.filter((task) => task.completed)
    return tasks
  }, [filter, tasks])

  const todayTasks = useMemo(() => {
    const todayKey = toDateKey(new Date())
    return tasks.filter((task) => task.dueDate === todayKey)
  }, [tasks])

  const handleAddTask = () => {
    const title = newTaskTitle.trim()
    if (!title) return

    setTasks((currentTasks) => [createTask(title), ...currentTasks])
    setNewTaskTitle('')
  }

  const handleToggleTask = (taskId: string) => {
    setTasks((currentTasks) =>
      currentTasks.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleDeleteTask = (taskId: string) => {
    setTasks((currentTasks) => currentTasks.filter((task) => task.id !== taskId))
  }

  const showPreviousMonth = () => {
    setCalendarDate(
      (currentDate) => new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1),
    )
  }

  const showNextMonth = () => {
    setCalendarDate(
      (currentDate) => new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1),
    )
  }

  return (
    <div className="app-shell">
      <Sidebar />

      <main className="main-content">
        <Header />

        <div className="dashboard-grid">
          <section className="workspace" aria-labelledby="page-title">
            <SummaryCards stats={stats} />

            <section className="task-panel" id="tasks" aria-label="Список задач">
              <TaskForm
                value={newTaskTitle}
                onChange={setNewTaskTitle}
                onSubmit={handleAddTask}
              />
              <TaskFilters activeFilter={filter} onChange={setFilter} />
              <TaskList
                tasks={filteredTasks}
                filter={filter}
                hasAnyTasks={tasks.length > 0}
                onToggle={handleToggleTask}
                onDelete={handleDeleteTask}
              />
            </section>
          </section>

          <aside className="side-column" aria-label="Календарь и задачи на сегодня">
            <Calendar
              displayedDate={calendarDate}
              onPrevious={showPreviousMonth}
              onNext={showNextMonth}
            />
            <TodayCard tasks={todayTasks} onToggle={handleToggleTask} />
          </aside>
        </div>
      </main>
    </div>
  )
}

export default App
