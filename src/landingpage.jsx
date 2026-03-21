import React, { useState, useEffect } from "react";
import { ChevronDown, Menu, X, Moon, Sun } from "lucide-react";
import { useParams } from "react-router-dom"
import { Link } from "react-router-dom"
import { useRef } from "react"
import { Mail, Facebook, Instagram, Youtube, Music } from "lucide-react"
// Navigation Data
const backendURL = import.meta.env.VITE_API_URL
// Social Media Data
const socialMedia = [
  {
    name: "Email",
    url: "mailto:ikappmammesir01@gmail.com",
    icon: "fa-solid fa-envelope",
  },
  {
    name: "Facebook",
    url: "https://facebook.com/ikappmam_mesir",
    icon: "fa-brands fa-facebook",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/ikappmam_mesir/",
    icon: "fa-brands fa-instagram",
  },
  {
    name: "YouTube",
    url: "https://youtube.com/@ikappmam_mesir",
    icon: "fa-brands fa-youtube",
  },
  {
    name: "TikTok",
    url: "https://tiktok.com/@ikappmam_mesir",
    icon: "fa-brands fa-tiktok",
  },
]

// Dropdown Menu Component
function NavDropdown({ item, isMobile = false, isOpen, onToggle }) {
  const [subMenuOpen, setSubMenuOpen] = useState({});

  const handleSubToggle = (idx) => {
    setSubMenuOpen((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <div className={`relative group ${isMobile ? "w-full" : ""}`}>
      <button
        onClick={() => isMobile && onToggle()}
        className={`flex items-center gap-1 px-3 py-2 rounded-md hover:bg-amber-100 transition text-amber-900 ${
          isMobile ? "w-full justify-between" : ""
        }`}
      >
        {item.label}
        <ChevronDown size={16} />
      </button>

      {item.children && (
        <div
          className={`${
            isMobile && isOpen ? "block" : isMobile ? "hidden" : "hidden group-hover:block"
          } absolute left-0 mt-0 w-48 bg-amber-50 rounded-lg shadow-lg z-50 border border-amber-200 ${
            isMobile ? "static mt-2 w-full bg-amber-50 shadow-none" : ""
          }`}
        >
          {item.children.map((child, idx) =>
            child.children ? (
              <div key={idx} className="relative group">
                <button
                  onClick={() => isMobile && handleSubToggle(idx)}
                  className={`w-full text-left px-4 py-2 hover:bg-amber-100 text-sm flex items-center justify-between text-amber-900 ${
                    isMobile ? "" : "group-hover:bg-amber-100"
                  }`}
                >
                  {child.label}
                  <ChevronDown size={14} className={subMenuOpen[idx] ? "rotate-180" : ""} />
                </button>
                {(isMobile ? subMenuOpen[idx] : true) && (
                  <div
                    className={`${
                      isMobile
                        ? "block ml-4 border-l-2 border-amber-300"
                        : "hidden group-hover:block absolute left-full top-0 w-48 bg-amber-50 rounded-lg shadow-lg border border-amber-200"
                    }`}
                  >
                    {child.children.map((grandchild, jdx) => (
                      <a
                        key={jdx}
                        href={grandchild.url}
                        className="block px-4 py-2 text-sm hover:bg-amber-100 text-amber-900"
                      >
                        {grandchild.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={idx}
                href={child.url}
                className="block px-4 py-2 text-sm hover:bg-amber-100 text-amber-900"
              >
                {child.label}
              </a>
            )
          )}
        </div>
      )}
    </div>
  );
}

// Main Navigation Component
function Navigation({ tags, isMobile = false }) {
  return (
    <nav className={`flex gap-1 ${
      isMobile ? "flex-col w-full" : "flex-row hidden md:flex"
    }`}>

      {tags.map((tag, idx) => (

        <a
          key={idx}
          href={`/tag/${tag}`}
          className="px-3 py-2 rounded-md hover:bg-amber-100 transition font-semibold text-sm text-amber-900"
        >
          {tag}
        </a>

      ))}

    </nav>
  )
}

// Header Component
function Header({ darkMode, setDarkMode, mobileMenuOpen, setMobileMenuOpen, tags }) {
  return (
    <header className={`sticky top-0 z-40 shadow-md border-b-4 ${
      darkMode 
        ? "bg-gray-900 border-amber-900" 
        : "bg-amber-50 border-amber-900"
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 flex-shrink-0">
            <img
              src="https://1vfc26a2sg.ucarecd.net/d811df1d-06cc-45c3-adce-1b48f94c5d92/316589693_1268946550337311_1736948370781311720_n.jpg"
              alt="IKAPPMAM MESIR"
              className="h-12 w-auto"
            />
            <div className="hidden sm:block">
              <h1 className={`text-lg font-bold ${darkMode ? "text-amber-50" : "text-amber-900"}`}>
                IKAPPMAMM MESIR
              </h1>
              <p className={`text-xs ${darkMode ? "text-amber-200" : "text-amber-700"}`}>
                Istiqomah
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:block flex-1">
            <Navigation tags={tags} />
          </div>

          {/* Right Side Icons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition ${
                darkMode 
                  ? "bg-gray-800 hover:bg-gray-700 text-amber-400" 
                  : "bg-amber-100 hover:bg-amber-200 text-amber-900"
              }`}
              aria-label="Toggle dark mode"
              title={darkMode ? "Light Mode" : "Dark Mode"}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg transition ${
                darkMode 
                  ? "bg-gray-800 hover:bg-gray-700 text-amber-400" 
                  : "bg-amber-100 hover:bg-amber-200 text-amber-900"
              }`}
              aria-label="Toggle mobile menu"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className={`md:hidden mt-4 pb-4 border-t-2 ${
            darkMode 
              ? "border-gray-700 bg-gray-800" 
              : "border-amber-200"
          } pt-4`}>
            <Navigation isMobile={true} openMenus={openMenus} setOpenMenus={setOpenMenus} />
          </div>
        )}
      </div>
    </header>
  );
}

function ArticleContent({ darkMode }) {
  
  const { tag, slug } = useParams()

  const [posts, setPosts] = useState([])
  const [post, setPost] = useState(null)
  const [groupedPosts, setGroupedPosts] = useState({})
  const hasIncremented = useRef(false)

  // ambil gambar dari html
  const getImage = (html) => {
    const match = html.match(/<img[^>]+src="([^">]+)"/)
    return match ? match[1] : "https://via.placeholder.com/300"
  }

  useEffect(() => {
  const fetchData = async () => {
    try {

      // 🏠 HOMEPAGE
      if (!tag && !slug) {
        const tagRes = await fetch(`${backendURL}/posts/tags`)
        const tags = await tagRes.json()

        const grouped = {}

        for (const t of tags) {
          const res = await fetch(`${backendURL}/posts/tag/${t}`)
          const data = await res.json()

          grouped[t] = data.slice(0, 5)
        }

        setGroupedPosts(grouped)
        setPosts([])
        setPost(null)
      }

      // 📄 SINGLE POST (🔥 PINDAH KE ATAS)
      else if (slug) {
        const res = await fetch(`${backendURL}/posts/${slug}`)
        const data = await res.json()

        setPost(data)
        setPosts([])
        setGroupedPosts({})

        // 🔥 FIX DOUBLE VIEW
        if (!hasIncremented.current) {
          hasIncremented.current = true

          await fetch(`${backendURL}/posts/view/${slug}`, { method: "PUT" })
        }
      }

      // 📂 TAG PAGE
      else if (tag) {
        const res = await fetch(`${backendURL}/posts/tag/${tag}`)
        const data = await res.json()

        setPosts(data)
        setGroupedPosts({})
        setPost(null)
      }

    } catch (err) {
      console.error(err)
    }
  }

  fetchData()

}, [tag, slug]) // 🔥 ini penting!

  // =========================
  // 📄 SINGLE POST
  // =========================
  if (post) {
    return (
      <article
        className={`rounded-lg shadow-lg p-6 md:p-8 border-2 ${
          darkMode
            ? "bg-gray-800 border-gray-700 text-gray-50"
            : "bg-amber-50 border-amber-200"
        }`}
      >

        <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          {post.title}
        </h1>

        <section
          className="max-w-none space-y-5 text-justify leading-8"
          dangerouslySetInnerHTML={{ __html: post.content }}
        />

        <div className="mt-8 pt-6 border-t text-right text-sm">
          <p>
            Penulis: <span className="font-semibold">{post.author}</span>
          </p>
        </div>

      </article>
    )
  }

  // =========================
  // 📂 TAG PAGE
  // =========================
if (posts.length > 0) {
  return (
  <div
    className={`p-5 rounded shadow flex flex-col gap-6 border ${
      darkMode ? "bg-gray-800 border-gray-700" : "bg-amber-50 border-amber-200"
    }`}
  >

      {/* LABEL TAG (kayak queryMessage) */}
      <div>
        <span className="inline-block px-3 py-1 text-xs rounded bg-blue-500 text-white">
          {tag}
        </span>
      </div>

      {/* LIST POST */}
      <div className="flex flex-col gap-6">

        {posts.map((item, index) => (
          <article
            key={item._id}
            className="flex gap-5"
          >

            {/* THUMBNAIL */}
            <a href={`/post/${item.slug}`} className="w-48 shrink-0">
              <div className="relative">

                <img
                  src={getImage(item.content)}
                  className="w-full h-32 object-cover rounded"
                />

                {/* TAG di atas gambar */}
                <span className="absolute top-2 left-2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs px-2 py-1 rounded">
                  {tag}
                </span>

              </div>
            </a>

            {/* CONTENT */}
            <div className="flex flex-col">

              {/* TITLE */}
              <a href={`/post/${item.slug}`}>
                <h2 className="font-bold text-lg leading-snug hover:text-blue-500 transition">
                  {item.title}
                </h2>
              </a>

              {/* EXCERPT */}
              <p className="text-sm opacity-70 mt-1">
                {item.content.replace(/<[^>]+>/g, "").slice(0, 120)}...
              </p>

              {/* META */}
              <div className="text-xs opacity-70 mt-2">
                <span className="font-semibold">
                  {item.author || "Admin"}
                </span>
                <span> - </span>
                <span>
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>

            </div>

          </article>
        ))}

      </div>

    </div>
  )
}

  // =========================
  // 🏠 HOMEPAGE
  // =========================
  if (Object.keys(groupedPosts).length > 0) {
    return (
<div className="space-y-10">

  {Object.keys(groupedPosts).map((t) => {

    const posts = groupedPosts[t]

    return (
    <div
      key={t}
      className={`p-5 rounded shadow border ${
        darkMode ? "bg-gray-800 border-gray-700" : "bg-amber-50 border-amber-300"
      }`}
    >

        {/* HEADER */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">{t}</h2>

          <a
            href={`/tag/${t}`}
            className="text-blue-500 text-sm"
          >
            Lihat semua
          </a>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-3 gap-4">

          {/* KIRI (ARTIKEL BESAR) */}
          {posts[0] && (
            <a
              href={`/post/${posts[0].slug}`}
              className="col-span-2"
            >
              <div className="relative h-64 rounded overflow-hidden">

                <img
                  src={getImage(posts[0].content)}
                  className="w-full h-full object-cover"
                />

                {/* overlay */}
                <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-4 text-white">

                  <span className="text-xs uppercase">
                    {t}
                  </span>

                  <h3 className="font-bold text-lg leading-tight">
                    {posts[0].title}
                  </h3>

                  <span className="text-xs opacity-80">
                    {new Date(posts[0].createdAt).toLocaleDateString()}
                  </span>

                </div>

              </div>
            </a>
          )}

          {/* KANAN (LIST) */}
          <div className="space-y-3">

            {posts.slice(1).map((item) => (
              <a
                key={item._id}
                href={`/post/${item.slug}`}
                className="flex gap-3"
              >

                <img
                  src={getImage(item.content)}
                  className="w-16 h-16 object-cover rounded"
                />

                <div>

                  {/* ❗ SESUAI REQUEST: cuma judul */}
                  <h4 className="text-sm font-semibold leading-tight">
                    {item.title}
                  </h4>

                  {/* ❗ SESUAI REQUEST: cuma tanggal */}
                  <span className="text-xs opacity-70">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </span>

                </div>

              </a>
            ))}

          </div>

        </div>

      </div>
    )
  })}

</div>
    )
  }

  // =========================
  // ⏳ LOADING
  // =========================
  return <div className="p-10 text-center">Loading...</div>
}

// Popular Posts Sidebar Component
function PopularPostsSidebar({ darkMode }) {

  const [popularPosts, setPopularPosts] = useState([])

  // ✅ ambil gambar dari content HTML
  const getImage = (post) => {
    if (!post) return "/no-image.png"

    // kalau suatu saat ada field image
    if (post.image) return post.image

    if (post.content) {
      const match = post.content.match(/<img[^>]+src="([^">]+)"/)
      if (match) return match[1]
    }

    return "/no-image.png"
  }

  useEffect(() => {
    const fetchPopular = async () => {
      try {
        const res = await fetch(`${backendURL}/posts`)
        const data = await res.json()

        // ✅ hindari error kalau bukan array
        if (!Array.isArray(data)) return

        const sorted = [...data].sort(
          (a, b) => (b.views || 0) - (a.views || 0)
        )

        setPopularPosts(sorted.slice(0, 3))
      } catch (err) {
        console.error("Gagal fetch popular posts:", err)
      }
    }

    fetchPopular()
  }, [])

  return (
    <section
      className={`rounded-lg shadow-lg p-5 border-2 ${
        darkMode
          ? "bg-gray-800 border-gray-700 text-gray-50"
          : "bg-amber-50 border-amber-200"
      }`}
    >
      <h3
        className={`text-lg font-bold mb-4 border-b-2 pb-2 ${
          darkMode
            ? "text-amber-400 border-gray-700"
            : "text-amber-900 border-amber-700"
        }`}
      >
        🔥 Terpopuler
      </h3>

      <div className="space-y-4">
        {popularPosts.length === 0 ? (
          <p className="text-sm opacity-70">Belum ada data...</p>
        ) : (
          popularPosts.map((post) => (
            <div
              key={post._id}
              className={`flex gap-3 pb-3 border-b ${
                darkMode ? "border-gray-700" : "border-amber-200"
              }`}
            >
              {/* ✅ GAMBAR */}
              <img
                src={getImage(post)}
                onError={(e) => (e.target.src = "/no-image.png")}
                alt={post.title}
                className="w-20 h-16 object-cover rounded border-2 border-amber-700"
              />

              {/* ✅ KONTEN */}
              <div className="flex-1">
                {post.tag && (
                  <span className="text-xs bg-amber-100 text-amber-700 px-2 py-1 rounded">
                    {post.tag}
                  </span>
                )}

                <a
                  href={`/post/${post.slug}`}
                  className="block font-semibold text-sm hover:text-amber-600"
                >
                  {post.title}
                </a>

                <p className="text-xs text-amber-700">
                  {post.createdAt
                    ? new Date(post.createdAt).toLocaleDateString()
                    : "-"}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </section>
  )
}

// Rubrik/Labels Sidebar Component
function LabelsSidebar({ darkMode }) {

  const [labels, setLabels] = useState([])

  useEffect(() => {
    const fetchLabels = async () => {
      try {
        const res = await fetch(`${backendURL}/posts/tags-count`)
        const data = await res.json()
        setLabels(data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchLabels()
  }, [])

  return (
    <div
      className={`p-5 rounded shadow ${
        darkMode ? "bg-gray-800" : "bg-amber-50 border border-amber-200"
      }`}
    >

      <h3 className={`font-bold mb-4 ${
        darkMode ? "text-amber-400" : "text-amber-900"
      }`}>
        📂 Rubrik
      </h3>

<ul className="space-y-2">
  {Array.isArray(labels) &&
    (labels || []).map((item, index) => {

      const label = typeof item === "string" ? item : item._id
      const count = typeof item === "string" ? null : item.count

      return (
        <li key={index}>
          <a
            href={`/tag/${label}`}
            className={`flex justify-between items-center ${
              darkMode 
                ? "text-gray-300 hover:text-amber-300"
                : "text-amber-900 hover:text-amber-700"
            }`}
          >
            <span>{label}</span>

            {count !== null && (
              <span className="text-xs px-2 py-1 rounded bg-amber-700 text-white">
                {count}
              </span>
            )}
          </a>
        </li>
      )
    })}
</ul>

    </div>
  )
}

// Featured Image Sidebar Component
function FeaturedImageSidebar({ darkMode }) {

  const [post, setPost] = useState(null)

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await fetch(`${backendURL}/posts/sejarah-ikappmamm-mesir`)
        const data = await res.json()
        setPost(data)
      } catch (err) {
        console.error(err)
      }
    }

    fetchPost()
  }, [])

  const getImage = (html) => {
    const match = html?.match(/<img[^>]+src="([^">]+)"/)
    return match ? match[1] : "https://via.placeholder.com/300"
  }

  if (!post) {
    return <div className="p-5">Loading...</div>
  }

  return (
    <section className={`rounded-lg shadow-lg p-5 border-2 ${
      darkMode 
        ? "bg-gray-800 border-gray-700 text-gray-50" 
        : "bg-amber-50 border-amber-200"
    }`}>

      <h3 className={`text-lg font-bold mb-3 border-b-2 pb-2 ${
        darkMode 
          ? "text-amber-400 border-gray-700" 
          : "text-amber-900 border-amber-700"
      }`}>
        🏠 {post.title}
      </h3>

      <Link 
        to={`/post/${post.slug}`} 
        className="block border-4 border-amber-700 rounded-lg overflow-hidden"
      >
        <img
          src={getImage(post.content)}
          alt={post.title}
          className="w-full hover:opacity-90 transition"
        />
      </Link>

    </section>
  )
}
// fungsi video sidebar
function VideoSidebar({ darkMode }) {
  return (
    <section
      className={`rounded-lg shadow-lg p-5 border-2 ${
        darkMode
          ? "bg-gray-800 border-gray-700 text-gray-50"
          : "bg-amber-50 border-amber-200"
      }`}
    >
      <h3
        className={`text-lg font-bold mb-3 border-b-2 pb-2 ${
          darkMode
            ? "text-amber-400 border-gray-700"
            : "text-amber-900 border-amber-700"
        }`}
      >
        🎥 Video
      </h3>

      <div className="border-4 border-amber-700 rounded-lg overflow-hidden shadow-lg">
        <iframe
          width="100%"
          height="200"
          src="https://www.youtube.com/embed/aZV8f1F4Ud8"
          title="Sejarah Fismaba Mesir"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    </section>
  );
}
// Footer Component
function Footer({ darkMode }) {
  return (
    <footer className={`mt-12 border-t-4 ${
      darkMode 
        ? "bg-gray-900 border-amber-700 text-gray-100" 
        : "bg-amber-900 border-amber-700 text-amber-50"
    }`}>
      <div className="max-w-7xl mx-auto py-10 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
          {/* Footer Left */}
          <div>
            <a href="/" className="inline-flex items-center gap-2 mb-3">
              <img
                src="https://blogger.googleusercontent.com/img/a/AVvXsEhgJCAbKifcNcT9ZKWWAiiMjbjdhF3QLKJQjfgQKjdbUaGKmFXw9wPynoOWovUZA4Sfa17JWPrwD_wLrXIvooxrX_78dpX5MJiT4Cwj_DAp7sDWOCgpwvxlwtFRytNGY_CUdGfERO8RaS9Lh8oc5l0VlIeRSlWcI-4vCVqASRdr-GgLW5mEgScoeaSXSGDi=s150"
                alt="Fismaba"
                className="h-10 w-auto"
              />
              <div>
                <p className="font-bold text-lg">Fismaba Mesir</p>
                <p className={`text-xs ${darkMode ? "text-gray-400" : "text-amber-200"}`}>
                  Suara Fismaba Timur Tengah
                </p>
              </div>
            </a>
            <p className={`text-sm mt-3 leading-relaxed ${
              darkMode ? "text-gray-400" : "text-amber-100"
            }`}>
              Lahir dari semangat untuk mewadahi intelektualitas santri di kancah internasional,
              Safina berfungsi sebagai pusat pengembangan literasi, jurnalistik, dan karya tulis bagi
              para anggotanya, yang sedang menempuh studi di kawasan Timur Tengah, khususnya Mesir.
            </p>
          </div>

          {/* Footer Right */}
          <div>
            <h4 className={`font-bold mb-4 text-lg ${
              darkMode ? "text-amber-400" : "text-amber-100"
            }`}>
              Koneksi
            </h4>
            <div className="space-y-3">
              <div>
                <p className={`font-semibold mb-2 ${darkMode ? "text-amber-400" : "text-amber-100"}`}>
                  Media Sosial
                </p>
                <div className="flex flex-wrap gap-2">
                  {socialMedia.map((item, i) => (
                    <a
                      key={i}
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 hover:text-amber-500 transition"
                    >
                      <i className={item.icon}></i>
                      <span>{item.name}</span>
                    </a>
                  ))}
                </div>
              </div>
              <div>
                <p className={`font-semibold mb-2 ${darkMode ? "text-amber-400" : "text-amber-100"}`}>
                  Menu
                </p>
                <div className="flex flex-wrap gap-3 text-sm">
                  <a href="#" className={`underline transition ${
                    darkMode 
                      ? "hover:text-amber-300" 
                      : "hover:text-amber-200"
                  }`}>
                    Taaruf
                  </a>
                  <a href="#" className={`underline transition ${
                    darkMode 
                      ? "hover:text-amber-300" 
                      : "hover:text-amber-200"
                  }`}>
                    Personalia
                  </a>
                  <a href="#" className={`underline transition ${
                    darkMode 
                      ? "hover:text-amber-300" 
                      : "hover:text-amber-200"
                  }`}>
                    Kontak
                  </a>
                  <a href="#" className={`underline transition ${
                    darkMode 
                      ? "hover:text-amber-300" 
                      : "hover:text-amber-200"
                  }`}>
                    Disclaimer
                  </a>
                  <a href="#" className={`underline transition ${
                    darkMode 
                      ? "hover:text-amber-300" 
                      : "hover:text-amber-200"
                  }`}>
                    Privasi
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={`border-t-2 pt-6 text-center text-sm ${
          darkMode ? "border-gray-800 text-gray-400" : "border-amber-800 text-amber-200"
        }`}>
          <p>© 2026 Suara Fismaba Timur Tengah. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

// Main App Component
export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openMenus, setOpenMenus] = useState({});
  const [tags, setTags] = useState([])

    useEffect(() => {

    const fetchTags = async () => {

        try {

        const res = await fetch(`${backendURL}/posts/tags`)
        const data = await res.json()

        console.log("TAGS:", data)

        setTags(data)

        } catch (err) {

        console.error("Error fetching tags:", err)

        }

    }

    fetchTags()

    }, [])
  // Update root element for dark mode
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  return (
    <div className={`transition-colors duration-200 ${
      darkMode 
        ? "bg-gray-900 text-gray-50" 
        : "bg-amber-50 text-amber-900"
    } min-h-screen`}>
      {/* Header */}
    <Header
    darkMode={darkMode}
    setDarkMode={setDarkMode}
    mobileMenuOpen={mobileMenuOpen}
    setMobileMenuOpen={setMobileMenuOpen}
    tags={tags}
    />

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Article */}
          <div className="lg:col-span-2">
            <ArticleContent darkMode={darkMode} />
          </div>

          {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
        <PopularPostsSidebar darkMode={darkMode} />
        <LabelsSidebar darkMode={darkMode} />
        <FeaturedImageSidebar darkMode={darkMode} />

        <VideoSidebar darkMode={darkMode} />

        </aside>
        </div>
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} />
    </div>
  );
}