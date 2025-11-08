import BlogItem from './BlogItem'
import './BlogList.css'

function BlogList({ blogs, deleteBlog }) {
  if (blogs.length === 0) {
    return <p className="no-blogs">No blogs yet. Add one!</p>
  }

  return (
    <div className="blog-list">
      {blogs.map(blog => (
        <BlogItem key={blog.id} blog={blog} deleteBlog={deleteBlog} />
      ))}
    </div>
  )
}

export default BlogList
