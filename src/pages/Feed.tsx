
import { useEffect, useState } from 'react'
import { useAuth } from '../auth/AuthContext'
import { useAuthModal } from '../auth/AuthModalContext'
import { usePosts } from '../posts/PostsContext'
import PostEditor from '../components/PostEditor'
import PostCard from '../components/PostCard'
import Skeleton from '../components/Skeleton'

const FeedInner: React.FC = () => {
  const { user } = useAuth()
  const { open } = useAuthModal()
  const { posts } = usePosts()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 450)
    return () => clearTimeout(t)
  }, [])

  // const onInteract = () => {
  //   if (!user) { open('signin'); return }
  //   alert('Function not implemented')
  // }

  console.log('Rendering Feed with posts:', posts)

  return (
    <div className="feed-stack">
      <PostEditor />
      {loading ? (
        <>
          <Skeleton /><Skeleton />
        </>
      ) : (
        <>
          {posts.length === 0 ? (
            <div className="panel" style={{padding:20, textAlign:'center'}}>
              <div className="muted">No posts yet. Be the first!</div>
            </div>
          ) : posts.map(p => <PostCard key={p.id} post={p}  />)}
        </>
      )}
    </div>
  )
}

const Feed: React.FC = () => (
    <FeedInner />
)

export default Feed
