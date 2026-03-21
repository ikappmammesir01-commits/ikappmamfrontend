import { Navigate } from "react-router-dom"

export default function ProtectedRoute({ children }) {

  const isLoggedIn = localStorage.getItem("loggedIn")

  console.log("ProtectedRoute check:")
  console.log("loggedIn value:", isLoggedIn)

  if (!isLoggedIn) {
    console.log("User belum login → redirect ke /login")
    return <Navigate to="/login" />
  }

  console.log("User sudah login → boleh masuk")

  return children
}