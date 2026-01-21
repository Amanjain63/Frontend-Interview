import type { BlogType } from "../../types/blog";
type Props = {
    blog: BlogType | null
}
const Blog = ({blog}:Props) => {   
    if(!blog) return null;
    return (
        <div>
            <div>
                <img src={blog.coverImage} alt={blog.title} className='w-full h-80 object-cover' />
                <div className="p-7">
                    <div className="flex justify-between">
                        <h1 className="text-lg font-semibold text-gray-900 mb-2">
                            {blog.title}</h1>
                        <span className="text-xs font-bold  text-slate-600">
                            {new Date(blog.date).toLocaleDateString()}
                        </span>
                    </div>

                    <div className="flex justify-start mb-5 gap-2">
                        {blog.category.map((cat, index) => (
                            <span key={index} className="text-xs font-bold text-blue-900 uppercase">
                                {cat}
                            </span>
                        ))}
                    </div>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">
                        {blog.description}</p>
                    <div>
                        {blog.content.split("\n\n").map((paragraph, index) => (
                            <p key={index} className="text-sm text-gray-600 mb-3">
                                {paragraph}
                            </p>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Blog