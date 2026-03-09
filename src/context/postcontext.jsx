import { createContext, useState, useCallback } from 'react'

export const PostContext = createContext()

export default function PostContextProvider({ children }) {
  const [posts, setPosts] = useState([
    {
      id: 1,
      title: 'Artikel Pertama',
      author: 'Admin',
      category: 'Technology',
      content: '<p>Ini adalah artikel pertama</p>',
      image: null,
      createdAt: new Date(),
    },
  ])

  const addPost = useCallback((newPost) => {
    const post = {
      id: Date.now(),
      ...newPost,
      createdAt: new Date(),
    }
    setPosts((prev) => [post, ...prev])
    return post
  }, [])

  const updatePost = useCallback((id, updatedPost) => {
    setPosts((prev) =>
      prev.map((post) => (post.id === id ? { ...post, ...updatedPost } : post))
    )
  }, [])

  const deletePost = useCallback((id) => {
    setPosts((prev) => prev.filter((post) => post.id !== id))
  }, [])

  const getPost = useCallback(
    (id) => posts.find((post) => post.id === id),
    [posts]
  )

  return (
    <PostContext.Provider value={{ posts, addPost, updatePost, deletePost, getPost }}>
      {children}
    </PostContext.Provider>
  )
}