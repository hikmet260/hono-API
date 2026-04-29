import { Hono } from 'hono'
import { createComment, getComments } from '../services/comment.service'

const router = new Hono()

router.post('/', async (c) => {
	const data = await c.req.json()
	return c.json(await createComment(data))
})

router.get('/', async (c) => {
	return c.json(await getComments())
})

export default router

