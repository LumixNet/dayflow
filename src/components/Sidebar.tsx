import { Icon } from './Icon'

const navigationItems = [
  { href: '#tasks', label: 'Мои задачи', icon: 'home', active: true },
  { href: '#calendar', label: 'Календарь', icon: 'calendar', active: false },
  { href: '#statistics', label: 'Статистика', icon: 'stats', active: false },
] as const

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand" aria-label="DayFlow">
        <span className="brand-mark">
          <Icon name="check" />
        </span>
        <span className="brand-name">DayFlow</span>
      </div>

      <nav className="navigation" aria-label="Основная навигация">
        {navigationItems.map((item) => (
          <a
            className={`nav-link${item.active ? ' is-active' : ''}`}
            href={item.href}
            key={item.href}
            aria-current={item.active ? 'page' : undefined}
            title={item.label}
          >
            <Icon name={item.icon} />
            <span className="nav-label">{item.label}</span>
          </a>
        ))}
      </nav>

      <p className="sidebar-note">Ваши задачи сохраняются только в этом браузере.</p>
    </aside>
  )
}
