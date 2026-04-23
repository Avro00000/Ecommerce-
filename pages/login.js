import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useRouter } from 'next/router'
import Link from 'next/link'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const { signIn } = useAuth()
  const router = useRouter()

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await signIn(email, password)
    if (error) {
      alert(error.message)
    } else {
      router.push('/')
    }
    setLoading(false)
  }

  return (
    <div className="container" style={{ maxWidth: '450px', paddingTop: '6rem' }}>
      <h1 className="section-title" style={{ marginBottom: '3rem' }}>Login</h1>
      <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <input 
          type="email" 
          placeholder="Email" 
          required 
          className="btn"
          style={{ width: '100%', textAlign: 'left', textTransform: 'none' }}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input 
          type="password" 
          placeholder="Password" 
          required 
          className="btn"
          style={{ width: '100%', textAlign: 'left', textTransform: 'none' }}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button disabled={loading} className="btn btn-black" style={{ width: '100%' }}>
          {loading ? 'Logging in...' : 'Sign In'}
        </button>
      </form>
      <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--secondary)', fontSize: '0.875rem' }}>
        Don't have an account? <Link href="/signup" style={{ textDecoration: 'underline' }}>Create one</Link>
      </p>
    </div>
  )
}
