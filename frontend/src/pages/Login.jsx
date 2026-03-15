import { useState } from 'react'
import { login } from '../services/authService'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const data = await login(email, password)

      localStorage.setItem('token', data.token)
      localStorage.setItem('user', JSON.stringify(data.user))

      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div style={styles.wrapper}>
      <div style={styles.card}>
        <h1 style={styles.title}>AIRSUR</h1>
        <p style={styles.subtitle}>Sistema de Control y Evidencia</p>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="email"
            placeholder="Correo"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Entrar
          </button>

          {error && <div style={styles.error}>{error}</div>}
        </form>
      </div>
    </div>
  )
}

const styles = {
  wrapper: {
    minHeight: '100vh',
    width: '100%',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #0f2027, #203a43, #2c5364)',
    padding: '20px',
    boxSizing: 'border-box'
  },
  card: {
    width: '100%',
    maxWidth: '420px',
    backgroundColor: '#ffffff',
    borderRadius: '18px',
    padding: '40px 30px',
    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
    boxSizing: 'border-box'
  },
  title: {
    margin: 0,
    fontSize: '2rem',
    textAlign: 'center',
    color: '#203a43'
  },
  subtitle: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#555',
    fontSize: '0.95rem'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  input: {
    padding: '14px',
    fontSize: '1rem',
    borderRadius: '10px',
    border: '1px solid #ccc',
    outline: 'none'
  },
  button: {
    padding: '14px',
    fontSize: '1rem',
    borderRadius: '10px',
    border: 'none',
    backgroundColor: '#203a43',
    color: '#fff',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: '0.2s ease'
  },
  error: {
    color: 'red',
    textAlign: 'center',
    fontSize: '0.9rem'
  }
}
// admin@surocho.com Admin123