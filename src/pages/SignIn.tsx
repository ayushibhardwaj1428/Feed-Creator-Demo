
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

const SignIn: React.FC = () => {
  const { signIn } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try{
      await signIn(email, password); navigate('/')
    }catch(err:any){ setError(err?.message || 'Invalid credentials') }
    finally{ setLoading(false) }
  }

  return (
    <div className="container" style={{display:'grid', placeItems:'center', minHeight:'60vh'}}>
      <div className="panel modal anim-pop">
        <div className="auth-card">
          <div className="chip" style={{display:'inline-flex', alignItems:'center', gap:8}}>🔑 Sign In</div>
          <h2 className="auth-title">Sign in to continue</h2>
          <p className="auth-sub">Sign in to access all the features on this app</p>

          <form onSubmit={submit} style={{display:'grid', gap:12}}>
            <div>
              <label>Email or username</label>
              <input className="input" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label>Password</label>
              <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {error && <p style={{color:'crimson', fontSize:13}}>{error}</p>}
            <button className="btn btn--primary" disabled={loading} type="submit">{loading ? 'Please wait…' : 'Sign In'}</button>
          </form>

          <p className="muted" style={{marginTop:10}}>
            Do not have an account? <Link to="/signup" className="link">Sign Up</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignIn
