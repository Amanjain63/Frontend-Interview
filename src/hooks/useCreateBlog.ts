import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createBlog } from "../api/blogs"
import type { BlogType, CreateBlogInput } from "../types/blog"

export const useCreateBlog = () => {
  const queryClient = useQueryClient()

  return useMutation<BlogType, Error, CreateBlogInput>({
    mutationFn: createBlog,
    onSuccess: () => {
      // Re-fetch blogs list
      queryClient.invalidateQueries({ queryKey: ["blogs"] })
    }
  })
}
