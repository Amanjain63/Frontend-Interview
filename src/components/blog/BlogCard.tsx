import type { BlogType } from "../../types/blog";

type Props = {
  blog: BlogType
  onSelect: () => void
  isSelected?: boolean 
}

const BlogCard = ({ blog, onSelect, isSelected }: Props) => {
  return (
    <div
      onClick={onSelect}
      className={`
        w-full p-5 rounded-md cursor-pointer transition-all
        ${isSelected 
          ? "bg-blue-100 border border-blue-400 shadow-md" 
          : "bg-sky-50 hover:shadow-md hover:-translate-y-1"
        }
      `}
    >
      <div className="flex justify-between mb-3">
        <div className="flex gap-2">
          {blog.category.map((cat, index) => (
            <span key={index} className="text-xs font-bold text-blue-900 uppercase">
              {cat}
            </span>
          ))}
        </div>
        <span className="text-xs font-bold text-slate-600">
          {new Date(blog.date).toLocaleDateString()}
        </span>
      </div>

      <h3 className="text-lg font-semibold text-gray-900 mb-2">{blog.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2">{blog.description}</p>
    </div>
  )
}

export default BlogCard

