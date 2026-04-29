import { db } from '../db'
import { posts } from '../db/schema'

export const createPost = async (data: any) => {
  return db.insert(posts).values(data).returning()
}

export const getPostsByUser = async (userId: number) => {
  return db.select().from(posts).where(posts.userId.eq(userId))
}

export const getPosts = async () => {
  return db.select().from(posts)
}