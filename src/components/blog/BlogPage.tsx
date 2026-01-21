import React, { useState, useEffect } from "react"
import BlogCard from "./BlogCard"
import Blog from "./BlogContent"
import { useQuery } from "@tanstack/react-query"
import axios from "axios"
import type { BlogType } from "../../types/blog"
import { useOutletContext } from "react-router-dom"

interface OutletContext {
  searchId: string
}

const BlogPage = () => {
  const { searchId } = useOutletContext<OutletContext>()

  const { data: blogs, isLoading, error } = useQuery<BlogType[]>({
    queryKey: ["blogs"],
    queryFn: async () => {
      const response = await axios.get<BlogType[]>("http://localhost:3001/blogs")
      return response.data
    },
  })

  const [selectedBlog, setSelectedBlog] = useState<BlogType | null>(null)
  useEffect(() => {
    if (blogs && blogs.length > 0 && !selectedBlog) {
      setSelectedBlog(blogs[0])
    }
  }, [blogs, selectedBlog])

  // Filter blogs by searchId
  const filteredBlogs = searchId
    ? blogs?.filter(blog => blog.id === searchId)
    : blogs

  // Update selectedBlog if filtered list changes
  useEffect(() => {
    if (filteredBlogs && filteredBlogs.length > 0) {
      setSelectedBlog(filteredBlogs[0])
    } else {
      setSelectedBlog(null)
    }
  }, [filteredBlogs])

  if (isLoading) return <div>Loading blogs...</div>
  if (error) return <div>Error loading blogs.</div>

  return (
    <div className="bg-gray-100 min-h-screen px-4 md:px-6 py-8">
      <div className="max-w-9xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Blog List */}
        <div className="w-full space-y-4 max-h-[80vh] overflow-y-auto pr-2">
          <h1 className="text-center text-2xl font-bold text-gray-900 mb-4">
            Latest Articles
          </h1>
          {filteredBlogs?.length === 0 && (
            <p className="text-gray-500 text-center">No blog found with this ID.</p>
          )}
          {filteredBlogs?.map(blog => (
            <BlogCard
              key={blog.id}
              blog={blog}
              onSelect={() => setSelectedBlog(blog)}
              isSelected={selectedBlog?.id === blog.id} 
            />
          ))}
        </div>

        {/* Selected Blog */}
        <div className="lg:col-span-2">
          {selectedBlog ? (
            <Blog blog={selectedBlog} />
          ) : (
            <div className="text-gray-500 text-center mt-10">
              Select a blog to read
            </div>
          )}
        </div>

      </div>
    </div>
  )
}

export default BlogPage
