import { useState } from "react"
import { Eye, EyeOff } from "lucide-react"

export default function Login() {

  const [form, setForm] = useState({
    username: "",
    password: ""
  })

  const [showPassword, setShowPassword] = useState(false)
  const [message, setMessage] = useState("")

  const backendURL = import.meta.env.VITE_API_URL

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage("")
  
    try {
      const res = await fetch(`${backendURL}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(form)
      })
  
      const data = await res.json();
  
      if (!data.success) {
        setMessage(data.message);
        return;
      }
      
      // 🔥 PENTING: simpan token murni JWT, tanpa "Bearer "
      // login.jsx
      localStorage.setItem("token", data.token);
      localStorage.setItem("loggedIn", "true");
      
      // beri timeout minimal sebelum redirect supaya PostContext bisa membaca token
      setTimeout(() => {
        window.location.href = "/posts";
      }, 150);
      
      console.log("LOGIN SUCCESS");
      console.log("Token:", localStorage.getItem("token"));
      
      window.location.href = "/posts";
  
    } catch (err) {
      console.error(err)
      setMessage("Login gagal")
    }
  }

  return (
<div className="min-h-screen bg-gray-50 flex">

  {/* HERO IMAGE */}
  <div className="hidden md:flex md:w-1/2">
    <img
      src="https://62sv4hovlt.ucarecd.net/cf9608a8-d1ee-48c9-88b6-f8ba0d3975ad/316589693_1268946550337311_1736948370781311720_n.jpg"
      className="w-full h-screen object-cover"
    />
  </div>

  {/* FORM */}
  <div className="flex flex-col justify-center items-center w-full md:w-1/2 px-6">

    <div className="flex items-center gap-3 mb-6">
    <h1 className="text-2xl font-semibold text-emerald-700">IKAPMAMM</h1>
    </div>

    <div className="w-full max-w-md bg-white rounded-2xl shadow-sm p-6 space-y-6">

      <h2 className="text-3xl font-bold text-gray-900">Login</h2>

      <form onSubmit={handleSubmit} className="space-y-4">

        <div>
          <label className="text-sm text-gray-600">Username</label>
          <input
            type="text"
            name="username"
            value={form.username}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3"
          />
        </div>

        <div className="relative">
          <label className="text-sm text-gray-600">Password</label>
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            value={form.password}
            onChange={handleChange}
            className="w-full border rounded-xl px-4 py-3 pr-12"
          />

          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-[38px]"
          >
            {showPassword ? <EyeOff size={20}/> : <Eye size={20}/>}
          </button>

        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl"
        >
          Login
        </button>

        {message && (
          <div className="text-sm text-center text-red-500">
            {message}
          </div>
        )}

      </form>

    </div>
  </div>

</div>
  )
}
