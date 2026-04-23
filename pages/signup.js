import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useRouter } from 'next/router'
import Link from 'next/link'

export default function Signup() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false)
  const { signUp } = useAuth()
  const router = useRouter()

  const handleSignup = async (e) => {
    e.preventDefault()
    setLoading(true)
    const { error } = await signUp(email, password, fullName)
    if (error) {
      alert(error.message)
    } else {
      alert('Check your email for the confirmation link!')
      router.push('/login')
    }
    setLoading(false)
  }

  return (
    <div className="container" style={{ maxWidth: '450px', paddingTop: '6rem' }}>
      <h1 className="section-title" style={{ marginBottom: '3rem' }}>Create Account</h1>
      <form onSubmit={handleSignup} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <input 
          type="text" 
          placeholder="Full Name" 
          required 
          className="btn"
          style={{ width: '100%', textAlign: 'left', textTransform: 'none' }}
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />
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
          {loading ? 'Creating account...' : 'Sign Up'}
        </button>
      </form>
      <p style={{ marginTop: '2rem', textAlign: 'center', color: 'var(--secondary)', fontSize: '0.875rem' }}>
        Already have an account? <Link href="/login" style={{ textDecoration: 'underline' }}>Login</Link>
      </p>
    </div>
  )
}
