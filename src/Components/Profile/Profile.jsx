import { useAuth } from '../AuthContext/AuthContext'
import { Link } from 'react-router-dom'
import styles from './Profile.module.css'

function Profile() {
  const { user, logout } = useAuth()

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <div className={styles.avatar}>
          {user?.name?.charAt(0) || user?.email?.charAt(0) || 'U'}
        </div>

        <h1>My Profile</h1>
        <p className={styles.description}>Manage your personal information.</p>

        <div className={styles.info}>
          <span>Full Name</span>
          <strong>{user?.name || 'Not provided'}</strong>
        </div>

        <div className={styles.info}>
          <span>Email Address</span>
          <strong>{user?.email}</strong>
        </div>

        <Link to="/account/bookings" className={styles.bookingLink}>
          View My Bookings
        </Link>

        <button onClick={logout}>Logout</button>
      </div>
    </section>
  )
}

export default Profile