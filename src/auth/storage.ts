
export type User = { id: string; email: string; name: string; password: string }
export type Session = { userId: string }

const USERS_KEY = 'vanilla.users'
const SESSION_KEY = 'vanilla.session'
const POSTS_KEY = 'vanilla.posts'

export const seedDemo = (): void => {
  const users = getUsers()
  if (users.length === 0) {
    const seeded: User[] = [
      { id: crypto.randomUUID(), email: 'demo@example.com', name: 'Demo', password: 'password123' },
      { id: crypto.randomUUID(), email: 'test@user.com', name: 'Test', password: 'testpass' },
    ]
    localStorage.setItem(USERS_KEY, JSON.stringify(seeded))
  }
}

export const getUsers = (): User[] => {
  try { return JSON.parse(localStorage.getItem(USERS_KEY) || '[]') } catch { return [] }
}
export const saveUsers = (users: User[]): void => {
  localStorage.setItem(USERS_KEY, JSON.stringify(users))
}

export const getSession = (): Session | null => {
  try { return JSON.parse(localStorage.getItem(SESSION_KEY) || 'null') } catch { return null }
}
export const saveSession = (session: Session | null): void => {
  if (session) localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  else localStorage.removeItem(SESSION_KEY)
}

export const getPosts = (): any[] => {
  try { return JSON.parse(localStorage.getItem(POSTS_KEY) || '[]') } catch { return [] }
}
export const savePosts = (posts: any[]): void => {
  localStorage.setItem(POSTS_KEY, JSON.stringify(posts))
}

export const deletePosts = (): void => {
  localStorage.removeItem(POSTS_KEY)
}