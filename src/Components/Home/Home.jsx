import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import EventCard from '../EventCard/EventCard'
import { getEvents } from '../../services/api'
import styles from './Home.module.css'

function Home() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await getEvents()

        const eventsData = response.data.data.map(event => ({
          id: event.id,
          title: event.title,
          category: event.category,
          location: `${event.location?.name || ''}, ${event.location?.city || ''}`,
          date: new Date(event.start).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          image: event.image?.url || ''
        }))

        setEvents(eventsData)
      } catch (error) {
        console.log('Error loading events')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  return (
    <div>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span>MAKE EVERY MOMENT COUNT</span>
          <h1>Discover Experiences Beyond The Ordinary.</h1>
          <p>
            Explore amazing events, discover new places
            and create memories worth remembering.
          </p>
          <Link to="/events" className={styles.button}>
            Explore Events →
          </Link>
        </div>
      </section>

      <section className={styles.featured}>
        <div className={styles.heading}>
          <span>DON'T MISS OUT</span>
          <h2>Featured Events</h2>
          <p>Find something exciting happening around you.</p>
        </div>

        <div className={styles.grid}>
          {loading ? (
            <p>Loading events...</p>
          ) : (
            events.slice(0, 3).map(event => (
              <EventCard key={event.id} event={event} />
            ))
          )}
        </div>

        <Link to="/events" className={styles.viewAll}>
          View All Events →
        </Link>
      </section>
    </div>
  )
}

export default Home