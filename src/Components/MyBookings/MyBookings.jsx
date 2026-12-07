import { useState } from 'react'
import styles from './MyBookings.module.css'

function MyBookings() {
  const [bookings, setBookings] = useState(() => {
    return JSON.parse(localStorage.getItem('bookings')) || []
  })

  const cancelBooking = (id) => {
  const confirmCancel = window.confirm('Are you sure you want to cancel this booking?')

  if (!confirmCancel) return

  const updatedBookings = bookings.filter(event => event.id !== id)

  setBookings(updatedBookings)
  localStorage.setItem('bookings', JSON.stringify(updatedBookings))
}

  return (
    <section className={styles.page}>
      <div className={styles.heading}>
        <span>YOUR EXPERIENCES</span>
        <h1>My Bookings</h1>
        <p>All your upcoming events in one place.</p>
      </div>

      {bookings.length > 0 ? (
        <div className={styles.grid}>
          {bookings.map(event => (
            <div className={styles.card} key={event.id}>
              <img src={event.image} alt={event.title} />

              <div className={styles.info}>
                <h3>{event.title}</h3>
                <p>{event.date}</p>
                <p>{event.location}</p>

                <button onClick={() => cancelBooking(event.id)}>
                  Cancel Booking
                </button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className={styles.empty}>
          <h2>No Bookings Yet</h2>
          <p>You haven't booked any events yet.</p>
        </div>
      )}
    </section>
  )
}

export default MyBookings