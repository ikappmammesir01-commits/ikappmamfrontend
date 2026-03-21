import { createContext, useState, useEffect, useCallback } from 'react'

export const PostContext = createContext()

export default function PostContextProvider({ children }) {
  const [posts, setPosts] = useState([])

  const backendURL = import.meta.env.VITE_API_URL  // ← taruh di atas

  // 🔥 FETCH DARI BACKEND
  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch(`${backendURL}/posts`)
      const data = await res.json()
      setPosts(data)
    } catch (err) {
      console.error(err)
    }
  }, [backendURL])

  useEffect(() => {
    fetchPosts()
  }, [fetchPosts])

  const addPost = useCallback(async (newPost) => {
    const res = await fetch(`${backendURL}/posts`, {   // ← ganti localhost
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(newPost),
    })

    if (!res.ok) throw new Error('Gagal menambahkan post')

    const data = await res.json()
    setPosts((prev) => [data, ...prev])
  }, [backendURL])

  const updatePost = useCallback(async (id, updatedPost) => {
    const res = await fetch(`${backendURL}/posts/${id}`, {  // ← ganti localhost
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(updatedPost),
    })

    if (!res.ok) throw new Error('Gagal update post')

    const data = await res.json()
    setPosts((prev) =>
      prev.map((post) => (post._id === id ? data : post))
    )
  }, [backendURL])

  const deletePost = useCallback(async (id) => {
    await fetch(`${backendURL}/posts/${id}`, {  // ← ganti localhost
      method: "DELETE",
      credentials: "include",
    })

    setPosts((prev) => prev.filter((post) => post._id !== id))
  }, [backendURL])

  const getPost = useCallback(
    (id) => posts.find((post) => post._id === id),
    [posts]
  )

  return (
    <PostContext.Provider value={{ posts, addPost, updatePost, deletePost, getPost }}>
      {children}
    </PostContext.Provider>
  )
}