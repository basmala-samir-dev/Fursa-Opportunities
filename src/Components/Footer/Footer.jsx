import { Link } from 'react-router-dom'
import styles from './Footer.module.css'

function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.content}>
        <div className={styles.brand}>
          <h2>VELORA<span>.</span></h2>
          <p>Discover experiences that make life memorable.</p>
        </div>

        <div className={styles.links}>
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/events">Events</Link>
          <Link to="/login">Login</Link>
        </div>

        <div className={styles.links}>
          <h3>Discover</h3>
          <p>Music & Concerts</p>
          <p>Art & Culture</p>
          <p>Workshops</p>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2026 VELORA. All rights reserved.</p>
        <p>Made for unforgettable moments.</p>
      </div>
    </footer>
  )
}

export default Footer