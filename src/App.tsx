
import { Routes, Route, NavLink, useLocation, useNavigate } from 'react-router-dom'
import Feed from './pages/Feed'
import SignIn from './pages/SignIn'
import SignUp from './pages/SignUp'
import { AuthProvider, useAuth } from './auth/AuthContext'
import { AuthModalProvider, useAuthModal } from './auth/AuthModalContext'
import { PostsProvider, usePosts } from './posts/PostsContext'
import { NotificationProvider } from './notification/NotificationContent'

const Header: React.FC = () => {
  const { user, signOut } = useAuth()
  const { open } = useAuthModal()
  const location = useLocation()
  const navigate = useNavigate()
   const { clearPosts } = usePosts()

  const goAuth = (path: '/signin' | '/signup') => {
    if (location.pathname === '/signin' || location.pathname === '/signup') {
      navigate(path)
    } else {
      open(path === '/signin' ? 'signin' : 'signup')
    }
  }

 const onSignOut = () => {
  signOut()
  clearPosts()          
  navigate('/')         
}

  return (
    <header className="app-header">
      <div className="app-header__inner">
        <NavLink to="/" className="logo">
          <span className="logo__mark" />
          <span>foo-rum</span>
        </NavLink>
        {!user ? (
         <div className="row">  <button className="btn btn--ghost login-link" onClick={() => goAuth('/signin')}>Login</button> <button className="btn btn--ghost login-link" onClick={() => goAuth('/signup')}>Sign up</button> </div>
        ) : (
          <div className="row">
            <span className="muted">Hi, {user.name}</span>
            <button className="btn" onClick={onSignOut}>Sign out</button>
          </div>
        )}
      </div>
    </header>
  )
}

const Shell: React.FC = () => (
  <div>
    <Header />
    <main className="container">
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/signin" element={<SignIn />} />
        <Route path="/signup" element={<SignUp />} />
      </Routes>
    </main>
  </div>
)

const App: React.FC = () => (
  <AuthProvider>
    <AuthModalProvider>
        <NotificationProvider>
      <PostsProvider>
        <Shell />
      </PostsProvider>
      </NotificationProvider>
    </AuthModalProvider>
  </AuthProvider>
)

export default App
