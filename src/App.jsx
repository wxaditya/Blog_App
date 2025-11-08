import { useState, useEffect } from 'react'
import './App.css'
import BlogForm from './BlogForm'
import BlogList from './BlogList'

function App() {
  const [blogs, setBlogs] = useState([])

  useEffect(() => {
    const savedBlogs = JSON.parse(localStorage.getItem('blogs')) || []
    setBlogs(savedBlogs)
  }, [])

  useEffect(() => {
    localStorage.setItem('blogs', JSON.stringify(blogs))
  }, [blogs])

  const addBlog = (title, content, image, video) => {
    const newBlog = { id: Date.now(), title, content, image, video }
    setBlogs([newBlog, ...blogs])
  }

  const deleteBlog = (id) => {
    setBlogs(blogs.filter(blog => blog.id !== id))
  }

  return (
    <div className="App">
      <h1>My Blog App 📝</h1>
      <BlogForm addBlog={addBlog} />
      <BlogList blogs={blogs} deleteBlog={deleteBlog} />
    </div>
  )
}

export default App
