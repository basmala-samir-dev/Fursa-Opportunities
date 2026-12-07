import { useState, useEffect } from 'react'
import EventCard from '../EventCard/EventCard'
import { getEvents } from '../../services/api'
import styles from './Events.module.css'

function Events() {
  const [events, setEvents] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await getEvents()

        const eventsData = response.data.data.map(event => ({
          id: event.id,
          title: event.title,
          category: event.category,
          location: `${event.location.name || ''}, ${event.location.city || ''}`,
          date: new Date(event.start).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          image: event.image?.url || ''
        }))

        setEvents(eventsData)
      } catch (error) {
        setError('Something went wrong. Please try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [])

  const categories = [
    'All',
    ...new Set(events.map(event => event.category))
  ]

  const filteredEvents = events.filter(event => {
    const matchesSearch = event.title.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === 'All' || event.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <span>FIND YOUR NEXT EXPERIENCE</span>
        <h1>Explore Events</h1>
        <p>Discover events and experiences made for you.</p>
      </div>

      <div className={styles.filters}>
        <input
          type="text"
          placeholder="Search events..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        <select
          value={category}
          onChange={e => setCategory(e.target.value)}
        >
          {categories.map(item => (
            <option key={item} value={item}>
              {item === 'All' ? 'All Categories' : item}
            </option>
          ))}
        </select>
      </div>

      <div className={styles.grid}>
        {loading ? (
          <p className={styles.empty}>Loading events...</p>
        ) : error ? (
          <p className={styles.empty}>{error}</p>
        ) : filteredEvents.length > 0 ? (
          filteredEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))
        ) : (
          <p className={styles.empty}>No events found.</p>
        )}
      </div>
    </section>
  )
}

export default Events