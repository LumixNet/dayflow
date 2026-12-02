import type { FormEvent } from 'react'
import { Icon } from './Icon'

type TaskFormProps = {
  value: string
  onChange: (value: string) => void
  onSubmit: () => void
}

export function TaskForm({ value, onChange, onSubmit }: TaskFormProps) {
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit()
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <label className="task-input-wrap">
        <span className="sr-only">Название новой задачи</span>
        <Icon name="plus" />
        <input
          className="task-input"
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Новая задача..."
          autoComplete="off"
          maxLength={180}
        />
      </label>
      <button className="add-button" type="submit">
        Добавить
      </button>
    </form>
  )
}
