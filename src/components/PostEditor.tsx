import { useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { useAuthModal } from '../auth/AuthModalContext'
import { usePosts } from '../posts/PostsContext'
import IconButton from './IconButton'

const PostEditor: React.FC = () => {
  const { user } = useAuth()
  const { open } = useAuthModal()
  const { addPost } = usePosts()
  const [text, setText] = useState('')

  const requireAuth = (fn: () => void) => {
    if (!user) { open('signin'); return }
    fn()
  }
  const alertNI = () => alert('Function not implemented')
  const publish = () => {
    if (!text.trim()) return
    addPost(text.trim())
    setText('')
  }

  return (
    <section className="panel anim-cardIn">
      <div className="toolbar">
        <div className="chip">Paragraph</div>
        <div className="spacer" />
        <div title="delete" className="btn" onClick={() => requireAuth(alertNI)} style={{background:'rgba(255,0,0,.06)', borderColor:'transparent'}}>🗑</div>
      </div>
      <div style={{padding:14}}>
        <textarea
          className="textarea"
          placeholder={user ? '😊 How are you feeling today?' : 'Sign in to start writing...'}
          value={text}
          onFocus={() => { if (!user) open('signin') }}
          onChange={e => setText(e.target.value)}
        />
      </div>
      <div className="editor-footer">
        <IconButton onClick={() => requireAuth(alertNI)} title="add">＋</IconButton>
        <IconButton onClick={() => requireAuth(alertNI)} title="emoji">😊</IconButton>
        <IconButton onClick={() => requireAuth(alertNI)} title="attach">📎</IconButton>
        <button className="btn btn--primary editor-publish" disabled={!text.trim()} onClick={() => requireAuth(publish)}>➤</button>
      </div>
    </section>
  )
}

export default PostEditor
