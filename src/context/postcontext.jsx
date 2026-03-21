// postcontext.jsx
import { createContext, useState, useEffect, useCallback } from "react";

export const PostContext = createContext();

export default function PostContextProvider({ children }) {
  const [posts, setPosts] = useState([]);

  // Backend URL dari environment variable
  const backendURL = import.meta.env.VITE_API_URL;

  // 🔥 FETCH SEMUA POST
  const fetchPosts = useCallback(async () => {
    try {
      const res = await fetch(`${backendURL}/posts`, {
        credentials: "include", // kirim cookie HttpOnly
      });

      if (!res.ok) throw new Error("Gagal mengambil posts");

      const data = await res.json();
      setPosts(data);
    } catch (err) {
      console.error("Error fetching posts:", err);
    }
  }, [backendURL]);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  // 🔥 ADD POST
  const addPost = useCallback(
    async (newPost) => {
      try {
        const res = await fetch(`${backendURL}/posts`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // kirim cookie
          body: JSON.stringify(newPost),
        });

        if (!res.ok) throw new Error("Gagal menambahkan post");

        const data = await res.json();
        setPosts((prev) => [data, ...prev]);
      } catch (err) {
        console.error(err);
        throw err;
      }
    },
    [backendURL]
  );

  // 🔥 UPDATE POST
  const updatePost = useCallback(
    async (id, updatedPost) => {
      try {
        const res = await fetch(`${backendURL}/posts/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include", // kirim cookie
          body: JSON.stringify(updatedPost),
        });

        if (!res.ok) throw new Error("Gagal update post");

        const data = await res.json();
        setPosts((prev) =>
          prev.map((post) => (post._id === id ? data : post))
        );
      } catch (err) {
        console.error("Error updating post:", err);
        throw err;
      }
    },
    [backendURL]
  );

  // 🔥 DELETE POST
  const deletePost = useCallback(
    async (id) => {
      try {
        const res = await fetch(`${backendURL}/posts/${id}`, {
          method: "DELETE",
          credentials: "include", // kirim cookie
        });

        if (!res.ok) throw new Error("Gagal hapus post");

        setPosts((prev) => prev.filter((post) => post._id !== id));
      } catch (err) {
        console.error(err);
        throw err;
      }
    },
    [backendURL]
  );

  // 🔥 GET SINGLE POST
  const getPost = useCallback(
    (id) => posts.find((post) => post._id === id),
    [posts]
  );

  return (
    <PostContext.Provider
      value={{ posts, addPost, updatePost, deletePost, getPost }}
    >
      {children}
    </PostContext.Provider>
  );
}
