import { Hono } from 'hono'
import { createUser, getUsers } from '../services/user.service.clean'

const router = new Hono()

router.post('/', async (c) => {
  const { name } = await c.req.json()
  return c.json(await createUser(name))
})

router.get('/', async (c) => {
  return c.json(await getUsers())
})

export default router
