import { Hono } from 'hono'
import { serve } from '@hono/node-server'
import userRoutes from './routes/user.routes'
import postRoutes from './routes/post.routes'
import commentRoutes from './routes/comment.routes'

const app = new Hono()

app.route('/users', userRoutes)
app.route('/posts', postRoutes)
app.route('/comments', commentRoutes)

// Root route (test)
app.get('/', (c) => c.text('API is running'))

serve({
	fetch: app.fetch,
	port: 3001,
})

console.log('Server running on http://localhost:3001')