import { formatMonth, getMonthDays, toDateKey } from '../lib/date'
import { Icon } from './Icon'

type CalendarProps = {
  displayedDate: Date
  onPrevious: () => void
  onNext: () => void
}

const weekdays = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс']

export function Calendar({ displayedDate, onPrevious, onNext }: CalendarProps) {
  const days = getMonthDays(displayedDate)
  const todayKey = toDateKey(new Date())

  return (
    <section className="calendar-card" id="calendar" aria-labelledby="calendar-title">
      <div className="calendar-header">
        <button
          className="calendar-nav"
          type="button"
          onClick={onPrevious}
          aria-label="Предыдущий месяц"
        >
          <Icon name="chevron-left" />
        </button>
        <h2 id="calendar-title">{formatMonth(displayedDate)}</h2>
        <button
          className="calendar-nav"
          type="button"
          onClick={onNext}
          aria-label="Следующий месяц"
        >
          <Icon name="chevron-right" />
        </button>
      </div>

      <div className="calendar-grid" aria-label={formatMonth(displayedDate)}>
        {weekdays.map((weekday, index) => (
          <span className={`weekday${index > 4 ? ' weekend' : ''}`} key={weekday}>
            {weekday}
          </span>
        ))}

        {days.map((day, index) => {
          const dateKey = day
            ? toDateKey(new Date(displayedDate.getFullYear(), displayedDate.getMonth(), day))
            : ''
          const isToday = dateKey === todayKey
          const isWeekend = index % 7 > 4

          return (
            <span
              className={`calendar-day${day ? '' : ' is-empty'}${isToday ? ' is-today' : ''}${isWeekend ? ' is-weekend' : ''}`}
              key={`${dateKey}-${index}`}
              aria-current={isToday ? 'date' : undefined}
            >
              {day ?? 0}
            </span>
          )
        })}
      </div>
    </section>
  )
}
