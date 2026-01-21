import axios from "axios"
import type { BlogType, CreateBlogInput } from "../types/blog"

const API_URL = "http://localhost:3001"

export const createBlog = async (
  blog: CreateBlogInput
): Promise<BlogType> => {
  const res = await axios.post(`${API_URL}/blogs`, blog)
  return res.data
}
