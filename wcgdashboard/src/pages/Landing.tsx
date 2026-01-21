import { useNavigate } from 'react-router-dom'
import styles from './Landing.module.css'

export function Landing() {
  const navigate = useNavigate()

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.hero}>
          <h1 className={styles.title}>
            Wilson Collective Group
          </h1>
          <p className={styles.subtitle}>
            The Complete Platform for Creators, Founders & Makers
          </p>

          <div className={styles.features}>
            <div className={styles.feature}>
              <span className={styles.icon}>🎯</span>
              <p>Project Planning & Execution</p>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>🎨</span>
              <p>Brand Identity & Voice</p>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>📝</span>
              <p>Content Creation Studio</p>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>🚀</span>
              <p>Launch Lab & Distribution</p>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>💰</span>
              <p>Commerce & Monetization</p>
            </div>
            <div className={styles.feature}>
              <span className={styles.icon}>🤖</span>
              <p>AI-Powered Guidance</p>
            </div>
          </div>
        </div>

        <button className={styles.button} onClick={() => navigate('/login')}>
          ENTER DASHBOARD
          <span className={styles.arrow}>→</span>
        </button>

        <div className={styles.footer}>
          <p>© 2026 Wilson Collective Group. Your creative operating system.</p>
        </div>
      </div>
    </div>
  )
}

