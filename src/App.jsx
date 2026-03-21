import { Routes, Route, Navigate } from "react-router-dom"

import PostList from "./pages/postlist"
import CreatePost from "./pages/createpost"
import EditPost from "./pages/editpost"
import LandingPage from "./landingpage"
import Login from "./pages/login"

import ProtectedRoute from "./components/protectedroute"

function App() {
  return (
    <Routes>

      <Route path="/login" element={<Login />} />

      <Route path="/landingpage" element={<LandingPage />} />

      <Route
        path="/posts"
        element={
          <ProtectedRoute>
            <PostList />
          </ProtectedRoute>
        }
      />

      <Route
        path="/posts/create"
        element={
          <ProtectedRoute>
            <CreatePost />
          </ProtectedRoute>
        }
      />

      <Route
        path="/posts/:id/edit"
        element={
          <ProtectedRoute>
            <EditPost />
          </ProtectedRoute>
        }
      />

      <Route path="/" element={<LandingPage />} />
      <Route path="/tag/:tag" element={<LandingPage />} />
      <Route path="/post/:slug" element={<LandingPage />} />

    </Routes>
  )
}

export default App
