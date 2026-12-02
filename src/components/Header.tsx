import { formatHeaderDate } from '../lib/date'
import { Icon } from './Icon'

export function Header() {
  return (
    <header className="page-header">
      <div className="page-heading">
        <h1 id="page-title">Мои задачи</h1>
        <p>Планируй, выполняй, отслеживай прогресс</p>
      </div>

      <div className="header-actions">
        <div className="today-pill">
          <Icon name="calendar" />
          <span>{formatHeaderDate(new Date())}</span>
        </div>
        <div className="profile-badge" aria-hidden="true">
          <Icon name="user" />
        </div>
      </div>
    </header>
  )
}
