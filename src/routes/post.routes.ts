import { Hono } from 'hono'
import { createPost, getPosts } from '../services/post.service'

const router = new Hono()

router.post('/', async (c) => {
	const data = await c.req.json()
	return c.json(await createPost(data))
})

router.get('/', async (c) => {
	return c.json(await getPosts())
})

export default router

