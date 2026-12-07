import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../AuthContext/AuthContext'
import styles from './Register.module.css'

function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const navigate = useNavigate()

  const handleRegister = (e) => {
    e.preventDefault()

    if (password.length < 6) {
      alert('Password must be at least 6 characters.')
      return
    }

    login({ name, email })
    navigate('/account')
  }

  return (
    <section className={styles.page}>
      <form className={styles.form} onSubmit={handleRegister}>
        <h1>Create Account</h1>
        <p>Join VELORA and discover new experiences.</p>

        <label>Full Name</label>
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={e => setName(e.target.value)}
          required
        />

        <label>Email Address</label>
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          placeholder="Create a password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          required
        />

        <button type="submit">Create Account</button>

        <p className={styles.switch}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </form>
    </section>
  )
}

export default Register