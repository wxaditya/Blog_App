import { useState } from 'react'
import './BlogForm.css'

function BlogForm({ addBlog }) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [image, setImage] = useState(null)
  const [video, setVideo] = useState(null)

  const handleFileChange = (e, setFile) => {
    const file = e.target.files[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setFile(reader.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    addBlog(title, content, image, video)
    setTitle('')
    setContent('')
    setImage(null)
    setVideo(null)
  }

  return (
    <form className="blog-form" onSubmit={handleSubmit}>
      <label htmlFor="title">Blog Title:</label>
      <input
        id="title"
        type="text"
        placeholder="Enter blog title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <label htmlFor="content">Blog Content:</label>
      <textarea
        id="content"
        placeholder="Enter blog content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      ></textarea>

      <label htmlFor="image">Upload Image:</label>
      <input
        id="image"
        type="file"
        accept="image/*"
        onChange={(e) => handleFileChange(e, setImage)}
      />

      <label htmlFor="video">Upload Video:</label>
      <input
        id="video"
        type="file"
        accept="video/*"
        onChange={(e) => handleFileChange(e, setVideo)}
      />

      <button type="submit">Add Blog</button>
    </form>
  )
}

export default BlogForm
