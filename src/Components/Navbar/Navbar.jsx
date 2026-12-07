import { Link } from 'react-router-dom'
import { useAuth } from '../AuthContext/AuthContext'
import styles from './Navbar.module.css'

function Navbar() {
  const { user, logout, theme, toggleTheme } = useAuth()

  return (
    <nav className={styles.navbar}>
      <Link to="/" className={styles.logo}>
        VELORA<span>.</span>
      </Link>

      <div className={styles.links}>
        <Link to="/">Home</Link>
        <Link to="/events">Events</Link>
        {user && <Link to="/account">Profile</Link>}
        {user && <Link to="/account/bookings">My Bookings</Link>}
      </div>

      <div className={styles.actions}>
        <button onClick={toggleTheme} className={styles.themeButton}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        {user ? (
          <button onClick={logout} className={styles.authButton}>
            Logout
          </button>
        ) : (
          <Link to="/login" className={styles.authButton}>
            Login
          </Link>
        )}

        {!user && (
          <Link to="/register" className={styles.registerButton}>
            Get Started
          </Link>
        )}
      </div>
    </nav>
  )
}

export default Navbar