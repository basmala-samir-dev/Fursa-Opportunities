import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { useAuth } from '../AuthContext/AuthContext'
import { getEventById } from '../../services/api'
import styles from './EventDetails.module.css'

function EventDetails() {
  const { id } = useParams()
  const { user } = useAuth()

  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        const response = await getEventById(id)
        const data = response.data

        const eventData = {
          id: data.id,
          title: data.title,
          category: data.category,
          location: `${data.location?.name || ''}, ${data.location?.city || ''}`,
          date: new Date(data.start).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'long',
            year: 'numeric'
          }),
          image: data.image?.url || '',
          description: data.summary || 'No description available.',
          price: data.admission?.price?.label || 'Price not available',
          url: data.url
        }

        setEvent(eventData)
      } catch (error) {
        setError('Unable to load event details.')
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id])

  const bookEvent = () => {
    const bookings = JSON.parse(localStorage.getItem('bookings')) || []

    if (!bookings.some(item => item.id === event.id)) {
      bookings.push(event)
      localStorage.setItem('bookings', JSON.stringify(bookings))
      alert('Your booking has been saved!')
    } else {
      alert('You already booked this event.')
    }
  }

  if (loading) {
    return <h2 className={styles.notFound}>Loading event...</h2>
  }

  if (error || !event) {
    return <h2 className={styles.notFound}>
      {error || 'Event not found.'}
    </h2>
  }

  return (
    <section className={styles.page}>
      <img src={event.image} alt={event.title} />

      <div className={styles.info}>
        <span>{event.category}</span>
        <h1>{event.title}</h1>
        <p>{event.description}</p>

        <div className={styles.details}>
          <p>📍 {event.location}</p>
          <p>📅 {event.date}</p>
          <p>🎟 {event.price}</p>
        </div>

        {user ? (
          <button onClick={bookEvent}>Book Your Place</button>
        ) : (
          <Link to="/login">Login to Book</Link>
        )}
      </div>
    </section>
  )
}

export default EventDetails