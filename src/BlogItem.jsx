import './BlogItem.css'

function BlogItem({ blog, deleteBlog }) {
  return (
    <div className="blog-item">
      <h2>{blog.title}</h2>
      <p>{blog.content}</p>

      {blog.image && <img src={blog.image} alt="Blog" className="blog-image" />}
      {blog.video && (
        <video controls className="blog-video">
          <source src={blog.video} type="video/mp4" />
          Your browser does not support video playback.
        </video>
      )}

      <button onClick={() => deleteBlog(blog.id)}>Delete</button>
    </div>
  )
}

export default BlogItem
