import { useState } from 'react'
import { Outlet, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import styles from './Dashboard.module.css'

const MENU_ITEMS = [
  { label: 'Home', path: '/dashboard' },
  { label: '🤖 WCG AI', path: '/dashboard/ai' },
  { label: 'Creators', path: '/dashboard/creators' },
  { label: 'Brand Builder', path: '/dashboard/brand-builder' },
  { label: 'Content Studio', path: '/dashboard/content-studio' },
  { label: 'Projects', path: '/dashboard/projects' },
  { label: 'Launch Lab', path: '/dashboard/launch-lab' },
  { label: 'Commerce Lite', path: '/dashboard/commerce' },
  { label: 'Funding & Support', path: '/dashboard/funding' },
  { label: 'Business Management', path: '/dashboard/business' },
  { label: 'Growth Experiments', path: '/dashboard/growth' },
  { label: 'Personal Brand', path: '/dashboard/personal-brand' },
  { label: 'Education & Playbooks', path: '/dashboard/education' },
  { label: 'Community', path: '/dashboard/community' },
  { label: 'Services Marketplace', path: '/dashboard/marketplace' },
  { label: 'Ideas & Inspiration', path: '/dashboard/ideas' },
  { label: 'Settings', path: '/dashboard/settings' },
]

export function DashboardPage() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [sidebarOpen, setSidebarOpen] = useState(true)

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  return (
    <div className={styles.container}>
      <aside className={`${styles.sidebar} ${!sidebarOpen ? styles.closed : ''}`}>
        <div className={styles.header}>
          <h2 className={styles.logo}>WCG</h2>
          <button
            className={styles.toggleBtn}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle sidebar"
          >
            ☰
          </button>
        </div>

        <nav className={styles.nav}>
          {MENU_ITEMS.map((item) => (
            <button
              key={item.path}
              className={`${styles.navItem} ${
                location.pathname === item.path || 
                (item.path === '/dashboard' && location.pathname === '/dashboard') 
                  ? styles.active 
                  : ''
              }`}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className={styles.footer}>
          <div className={styles.userInfo}>
            <p className={styles.userName}>{user?.name || 'User'}</p>
            <p className={styles.userEmail}>{user?.email}</p>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout}>
            Logout
          </button>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>
    </div>
  )
}
