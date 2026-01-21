import { useState } from "react"
import { useCreateBlog } from "../../hooks/useCreateBlog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

const CreateBlog = () => {
  const { mutate, isPending } = useCreateBlog()

  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [category, setCategory] = useState("")
  const [coverImage, setCoverImage] = useState("")
  const [content, setContent] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    mutate({
      title,
      description,
      category: category.split(",").map(c => c.trim()),
      coverImage,
      content,
      date: new Date().toISOString(),
    })

    setTitle("")
    setDescription("")
    setCategory("")
    setCoverImage("")
    setContent("")
  }

  return (
    <div className="min-h-screen from-slate-100 to-slate-200 flex items-center justify-center px-4">
      <Card className="w-full max-w-xl shadow-xl rounded-2xl bg-sky-50" >
        <CardHeader className="text-center space-y-1">
          <CardTitle className="text-3xl font-bold">
            Create New Blog
          </CardTitle>
          <CardDescription>
            Share your thoughts with the world 🌍
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label>Blog Title</Label>
              <Input
                placeholder="How I learned React"
                value={title}
                onChange={e => setTitle(e.target.value)}
                className="h-11"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label>Short Description</Label>
              <Input
                placeholder="A short summary of your blog"
                value={description}
                onChange={e => setDescription(e.target.value)}
                className="h-11"
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label>Categories</Label>
              <Input
                placeholder="react, frontend, web"
                value={category}
                onChange={e => setCategory(e.target.value)}
                className="h-11"
                required
              />
              <p className="text-xs text-muted-foreground">
                Separate categories using commas
              </p>
            </div>

            {/* Cover Image */}
            <div className="space-y-2">
              <Label>Cover Image URL</Label>
              <Input
                placeholder="https://image-url.com/banner.jpg"
                value={coverImage}
                onChange={e => setCoverImage(e.target.value)}
                className="h-11"
                required
              />
            </div>

            {/* Content */}
            <div className="space-y-2">
              <Label>Blog Content</Label>
              <Textarea
                placeholder="Write your blog content here..."
                rows={6}
                value={content}
                onChange={e => setContent(e.target.value)}
                className="resize-none"
                required
              />
            </div>

            {/* Submit */}
            <Button
              type="submit"
              disabled={isPending}
              className="w-full h-12 rounded-xl text-base font-semibold bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 shadow-md hover:shadow-lg disabled:opacity-60 disabled:cursor-not-allowed">
              {isPending ? "Publishing..." : "Publish Blog"}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export default CreateBlog
