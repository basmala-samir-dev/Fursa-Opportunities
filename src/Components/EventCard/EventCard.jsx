import { Link } from 'react-router-dom'
import styles from './EventCard.module.css'

function EventCard({ event }) {
  return (
    <div className={styles.card}>
      <img
        src={event.image}
        alt={event.title}
        referrerPolicy='no-referrer'
      />

      <div className={styles.info}>
        <span>{event.category}</span>
        <h3>{event.title}</h3>
        <p>{event.location}</p>

        <div className={styles.bottom}>
          <strong>{event.date}</strong>
          <Link to={`/events/${event.id}`}>View Details →</Link>
        </div>
      </div>
    </div>
  )
}

export default EventCard