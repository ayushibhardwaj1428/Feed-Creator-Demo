
import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { Link, useNavigate } from 'react-router-dom'

const SignUp: React.FC = () => {
  const { signUp } = useAuth()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null); setLoading(true)
    try{
      await signUp(name, email, password); navigate('/')
    }catch(err:any){ setError(err?.message || 'Failed to create account') }
    finally{ setLoading(false) }
  }

  return (
    <div className="container" style={{display:'grid', placeItems:'center', minHeight:'60vh'}}>
      <div className="panel modal anim-pop">
        <div className="auth-card">
          <div className="chip" style={{display:'inline-flex', alignItems:'center', gap:8}}>✨ Sign Up</div>
          <h2 className="auth-title">Create your account</h2>
          <p className="auth-sub">Join foo-rum to start posting</p>

          <form onSubmit={submit} style={{display:'grid', gap:12}}>
            <div>
              <label>Name</label>
              <input className="input" value={name} onChange={e => setName(e.target.value)} required />
            </div>
            <div>
              <label>Email</label>
              <input className="input" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div>
              <label>Password</label>
              <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            </div>
            {error && <p style={{color:'crimson', fontSize:13}}>{error}</p>}
            <button className="btn btn--primary" disabled={loading} type="submit">{loading ? 'Please wait…' : 'Create Account'}</button>
          </form>

          <p className="muted" style={{marginTop:10}}>
            Already have an account? <Link to="/signin" className="link">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default SignUp
