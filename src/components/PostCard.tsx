import { useState } from 'react'
import type { Post } from '../posts/PostsContext'
import { useNotify } from '../notification/NotificationContent';

const PostCard: React.FC<{ post: Post}> = ({ post }) => {
  const date = new Date(post.createdAt)
  const [liked, setLiked] = useState(false)
  const [pop, setPop] = useState(false)
  const notify = useNotify()

  const onLike = () => {
    setLiked(v => !v)
    setPop(true)
    window.setTimeout(() => setPop(false), 200)
  }

  const onInfo = (kind: 'comment' | 'share') => {
    notify.info(`${kind === 'comment' ? 'Comments' : 'Sharing'} — feature incoming ✨`)
  }

  return (
    <article className="panel post-card anim-cardIn">
      <div className="post-meta">
        <div className="meta-left">
          <img className="avatar" src={`https://i.pravatar.cc/150?u=${post.author.id}`} alt="avatar" />
          <div>
            <div style={{fontWeight:700}}>{post.author.name}</div>
            <div className="muted" style={{fontSize:12}}>
              {date.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'})} · {date.toLocaleDateString()}
            </div>
          </div>
        </div>
        <span className="chip">5 mins ago</span>
      </div>

      <p style={{lineHeight:1.6, fontSize:15, margin:'6px 0 8px'}}>{post.content}</p>

      <div className="actions">
        
        <button
          className={`btn btn--icon ${liked ? 'is-liked' : ''} ${pop ? 'is-pop' : ''}`}
          aria-pressed={liked}
          aria-label={liked ? 'Unlike' : 'Like'}
          onClick={onLike}
          title={liked ? 'Unlike' : 'Like'}
        >
          {liked ? '♥' : '♡'}
        </button>

        <button
          className="btn btn--icon"
          onClick={() => onInfo('comment')}
          aria-label="Comment (coming soon)"
          title="Comment (coming soon)"
        >
          💬
        </button>

      
        <button
          className="btn btn--icon"
          onClick={() => onInfo('share')}
          aria-label="Share (coming soon)"
          title="Share (coming soon)"
        >
          ↗
        </button>
      </div>
    </article>
  )
}

export default PostCard
