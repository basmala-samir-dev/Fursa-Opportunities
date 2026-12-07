import axios from 'axios'

const api = axios.create({
  baseURL: 'https://nawhe.com/api/v1'
})

export const getEvents = () => {
  return api.get('/events', {
    params: {
      country: 'GB',
      city: 'London',
      page: 1,
      per_page: 24
    }
  })
}

export const getEventById = async (id) => {
  const response = await getEvents()

  const event = response.data.data.find(
    item => item.id === Number(id)
  )

  if (!event) {
    throw new Error('Event not found')
  }

  return { data: event }
}

export const getEventByIds = (id) => {
  return api.get(`/events/${id}`)
}

export default api