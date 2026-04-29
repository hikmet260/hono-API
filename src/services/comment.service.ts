import { db } from '../db'
import { comments } from '../db/schema'

export const createComment = async (data: any) => {
  return db.insert(comments).values(data).returning()
}

export const getCommentsByPost = async (postId: number) => {
  return db.select().from(comments).where(comments.postId.eq(postId))
}

export const getComments = async () => {
  return db.select().from(comments)
}