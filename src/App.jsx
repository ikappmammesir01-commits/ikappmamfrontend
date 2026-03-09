import React, { useState, useEffect } from "react";
import { ChevronDown, Menu, X, Moon, Sun } from "lucide-react";

// Navigation Data
const navData = [
  {
    label: "Profil",
    children: [
      {
        label: "Bahrul Ulum",
        children: [
          { label: "Sejarah", url: "#sejarah" },
          { label: "Nama & Lambang", url: "#lambang" },
          { label: "Visi & Misi", url: "#visi" },
        ],
      },
      {
        label: "Fismaba Mesir",
        children: [
          { label: "Sejarah Singkat", url: "#sejarah-fismaba" },
          { label: "Filosofi Lambang", url: "#filosofi" },
          { label: "Susunan Pengurus", url: "#pengurus" },
        ],
      },
      {
        label: "Safina",
        children: [
          { label: "Taaruf", url: "#taaruf" },
          { label: "Filosofi Lambang", url: "#filosofi-safina" },
          { label: "Personalia", url: "#personalia" },
          { label: "Kontak", url: "#kontak" },
        ],
      },
    ],
  },
  {
    label: "Informasi",
    children: [
      { label: "Agenda Kegiatan", url: "#agenda" },
      { label: "Niskala", url: "#niskala" },
    ],
  },
  { label: "Jama'", url: "#jama" },
  { label: "Menara Azhar", url: "#menara" },
  { label: "Ngopi", url: "#ngopi" },
  { label: "Sawarma", url: "#sawarma" },
  {
    label: "Syawir",
    children: [
      { label: "Maqashid Syari'ah", url: "#maqashid" },
      { label: "Thariq Ila Turats", url: "#thariq" },
    ],
  },
  { label: "Warta", url: "#warta" },
];

// Popular Posts Data
const populerPosts = [
  {
    id: 1,
    title:
      "Lantik Pengurus Fismaba Mesir, Ketua Umum PP IKABU: Teladani Semangat Perjuangan Mbah Wahab",
    url: "#",
    tag: "Warta",
    date: "Februari 14, 2026",
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIMysAZuN-g8Ff5KQL_Vi10Rymv_bUksia47AHFVD8Sanvbl6q1Q7cGtQqhwqEZY1zaQ7mgpW0_rUh61wMXCFqlci-9AlHDR1UjXjNOdHQNv84cxHXaPXCvvBjEFir9V-nHTRcFKaJ3sMdNRr-ZPfjlWZooe5p5mRXIwYA4F4h43YV7aXvv6VbpmDgBMNt/w326-h194-p-k-no-nu-rw/WhatsApp%20Image%202026-02-13%20at%2021.00.00.jpeg",
  },
  {
    id: 2,
    title:
      "Iqra di Era Algoritma: Mengembalikan Nurani yang Terkoyak Modernisasi",
    url: "#",
    tag: "",
    date: "Februari 12, 2026",
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhv8qin2LCA6xAaTJ-S99GHyzrnQNIfyGPMQQFtGBxZqH6WBFZft-UBqh56mkPCdjgBD9E_rEagP1_IcUPtZyKlaE4jJDs0423T-f75uUzZYLu0Th3IKbhscDs2lUwnCF4W9uM4u_lDzgta4slSYK7Xty2GgNPzoDxdmupMZVmqU9RFMsg0kYeXyZ5XLtyo/w108-h75-p-k-no-nu-rw/df870ab3582548cc9732f7ae21df3f95.webp",
  },
  {
    id: 3,
    title:
      "Maqâshid Asy-Syarî'ah sebagai Titik Temu Antarmazhab dan Dasar Interaksi Antaragama",
    url: "#",
    tag: "Syawir",
    date: "Februari 28, 2024",
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgEOOYPK6wOBxM08kXPSJidPo8SZXHBMrfF85B9g2DA5_FRbqfIlVNqbm7QAqMJc6DupJ5VMsB74RDVkmBVI1lDX-i6QuVSovW98OrljIO2fhztVwasFzxyHvKjYm-L62ydojS4VdEd0UjoGe1T5SrHOyv944rLnzByLQYMWjHGunL0qYXNVp2Q1lHHFXO4/w108-h75-p-k-no-nu-rw/solve-2636254_1920.jpg",
  },
  {
    id: 4,
    title:
      "LPJ dan Pemilihan Ketua Baru; Regenerasi Menuju Fismaba yang Lebih Maju",
    url: "#",
    tag: "Warta",
    date: "November 27, 2023",
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhq0c1kwTw1zQc0h_soCKvE91oWZ_vFUlFtaeHOU61ywbXTzBsDZNwRFJYShNUydbz3lsd_zXca6fE50slm4vRKkK3dOyTGWhx7uoVCWrHZYyXB1eHI8sWsgM_RGx2youQ_5Peuc31kyhw9vFy-hIoeK15eRyk0axZEAP2S_2sdGOy0jeSBYvnraOENZ76W/w72-h72-p-k-no-nu/IMG_7075.jpg",
  },
  {
    id: 5,
    title: "Upgrading Kepengurusan: Mempererat Rasa, Menyatukan Cita",
    url: "#",
    tag: "Warta",
    date: "Februari 09, 2026",
    image:
      "https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEikNppVxAkhRq58nKbLnyjYsjp7rvcPuj9RYyLWvTEjEM6gQ4id6qnHVERRy-az5_tz3x8gY8I-cX72DqVzHn7aM5xAPWnWYRL3doo4WxXPKEpZC5fdKC778CTiY35crqC1XLJ8FwzwvzGdAAZ2vBGPdGvT3QAfC7DZjMJeTnbFI-PRcNiCJXegXiRUPkx-/w72-h72-p-k-no-nu/Upgrading%20Kepengurusan%20Mempererat%20Rasa,%20Menyatukan%20Cita.jpeg",
  },
];

// Labels/Rubrik Data
const labels = [
  { label: "Jama'", count: 11 },
  { label: "Menara Azhar", count: 3 },
  { label: "Ngopi", count: 20 },
  { label: "Sawarma", count: 3 },
  { label: "Syawir", count: 14 },
  { label: "Warta", count: 35 },
];

// Social Media Data
const socialMedia = [
  {
    name: "Email",
    url: "mailto:fismababahrululum@gmail.com",
    icon: "✉️",
  },
  {
    name: "Facebook",
    url: "https://www.facebook.com/fismaba.mesir.45",
    icon: "f",
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/fismabamesir_",
    icon: "📷",
  },
  {
    name: "YouTube",
    url: "https://www.youtube.com/@fismabamesir",
    icon: "▶️",
  },
  {
    name: "TikTok",
    url: "https://www.tiktok.com/@fismaba.mesir",
    icon: "🎵",
  },
];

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
function Navigation({ isMobile = false, openMenus, setOpenMenus }) {
  return (
    <nav
      className={`flex gap-1 ${
        isMobile ? "flex-col w-full" : "flex-row hidden md:flex"
      }`}
    >
      {navData.map((item, idx) =>
        item.children ? (
          <NavDropdown
            key={idx}
            item={item}
            isMobile={isMobile}
            isOpen={openMenus[idx]}
            onToggle={() =>
              setOpenMenus((prev) => ({ ...prev, [idx]: !prev[idx] }))
            }
          />
        ) : (
          <a
            key={idx}
            href={item.url}
            className="px-3 py-2 rounded-md hover:bg-amber-100 transition font-semibold text-sm text-amber-900"
          >
            {item.label}
          </a>
        )
      )}
    </nav>
  );
}

// Header Component
function Header({ darkMode, setDarkMode, mobileMenuOpen, setMobileMenuOpen, openMenus, setOpenMenus }) {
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
                Suara Timur Tengah
              </p>
            </div>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:block flex-1">
            <Navigation openMenus={openMenus} setOpenMenus={setOpenMenus} />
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

// Article Main Content Component
function ArticleContent({ darkMode }) {
  return (
    <article className={`rounded-lg shadow-lg p-6 md:p-8 border-2 ${
      darkMode 
        ? "bg-gray-800 border-gray-700 text-gray-50" 
        : "bg-amber-50 border-amber-200"
    }`}>
      <h1 className={`text-3xl md:text-4xl font-bold mb-6 text-center ${
        darkMode ? "text-amber-400" : "text-amber-900"
      }`}>
        Sejarah Singkat Fismaba Mesir
      </h1>

      {/* Featured Image */}
      <div className="flex flex-col items-center mb-6">
        <div className="border-4 border-amber-700 rounded-lg overflow-hidden shadow-xl">
          <img
            src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhRYdzaGuXFTh93mqOXY3W_FMtAFKbu-Vcfac3eS0K0W5TVZTUFld9BI3gGZdRJKhhVbUFJsy0mBdWArFxGhxsoSOLORd7HyYQtp-o3GR-tYsyhN3hXBp3mBaaj1Ehs5vvarSZRRBqnWa52hbNVbUYKDAXE33zrahYu24CuZ4hcrr6-dL2xL2xCU0YKA9oQ/s1920/WhatsApp%20Image%202023-07-21%20at%2022.32.35_waifu2x_photo_noise3_scale%20(1).png"
            alt="Fismaba 2003 di Makrom Abied"
            className="w-full max-w-2xl"
          />
        </div>
        <p className={`mt-3 text-sm italic font-semibold ${
          darkMode ? "text-amber-300" : "text-amber-700"
        }`}>
          Fismaba tahun 2003 di Makrom Abied
        </p>
      </div>

      {/* Main Content Text */}
      <section className={`max-w-none space-y-5 text-justify leading-8 ${
        darkMode ? "text-gray-300" : "text-amber-900"
      }`}>
        <p>
          Forum Informasi Silaturahmi Mahasiswa dan Alumni Bahrul Ulum Mesir−atau lebih dikenal
          dengan Fismaba Mesir−merupakan organisasi mahasiswa Al-Azhar yang bersegmentasi
          kekeluargaan dan sosial kemasyarakatan. Sesuai dengan namanya, Fismaba Mesir secara umum
          menjadi wadah bagi para Alumni Pondok Pesantren Bahrul 'Ulum Tambakberas Jombang, juga
          secara khusus bagi mahasiswa yang memiliki hubungan dengan instansi tersebut. Fismaba
          Mesir didirikan dengan tujuan membentuk kader yang bermanhaj Al-Azhar, serta menjaga
          silaturahmi antara alumni yang berdomisili di Republik Arab Mesir dengan keluarga Pondok
          Pesantren Bahrul 'Ulum. Selain itu, Fismaba Mesir juga berfungsi sebagai wadah
          pengembangan anggotanya, mulai aspek intelektual, spiritual, dan juga sosial. Sejak awal
          berdiri, organisasi ini berpusatkan di provinsi Kairo. Sempat berpusat di Hay 'Asyir.
          Namun, beberapa tahun belakangan pusat dinamikanya dipindah ke distrik Darrasah, lantaran
          sebagian besar anggota yang bermukim di daerah tersebut.
        </p>

        <p>
          Sebelumnya, awal mula ikatan antara Pondok Pesantren Bahrul 'Ulum dengan Al-Azhar terjalin
          saat KH. Najib Wahab melanjutkan studi di Universitas Al-Azhar pada tahun 1956. Beliau
          juga merupakan salah satu inisiator berdirinya KMNU Mesir. Sekarang lebih dikenal dengan
          PCINU Mesir. Namun sangat disayangkan, sejak kepulangan beliau ke tanah air, pada tahun
          1961, tak banyak catatan tentang hubungan antara Al-Azhar dengan Pondok Pesantren Bahrul
          'Ulum.
        </p>

        <p>
          Hubungan antara kedua lembaga ini kembali diketahui saat beberapa alumni Pondok Pesantren
          Bahrul 'Ulum melanjutkan studi ke Mesir pada tahun 1997. Di tahun ini pula, para Alumni
          Bahrul 'Ulum mulai membentuk aliansi. Seiring berjalannya waktu, aliansi itu terus
          berkembang, baik secara administratif maupun keanggotaan. Hingga pada tahun 2003, kunjungan
          KH. Abdul Nashir Fattah ke Mesir guna mengantar Alumni Bahrul 'Ulum yang melanjutkan studi
          ke Al-Azhar menjadi momen diresmikannya Fismaba Mesir sebagai organisasi. Kemudian di tahun
          itu pula, Fismaba Mesir resmi menjadi salah satu almamater di bawah naungan PPMI Mesir.
        </p>

        <p>
          Setelah berdinamika panjang dan melewati beberapa tahun masa keemasan juga penuh prestasi,
          Fismaba Mesir sempat memasuki masa vakum selama kurang lebih 5 tahun. Masa vakum ini dimulai
          setelah kejadian krisis ekonomi Mesir, dan berlangsung sekitar tahun 2013-2017. Kondisi itu
          terjadi lantaran kurangnya anggota aktif dan sempat beberapa kali mengalami masa kekosongan
          anggota baru. Sampai pada tahun 2017 Bahrul 'Ulum kembali mengirimkan beberapa kadernya guna
          melanjutkan studi ke Universitas Al-Azhar. Di tahun itu pula, Fismaba Mesir kembali berdinamika
          sebagai organisasi, dengan AD-ART yang baru. Hingga saat ini, Fismaba Mesir terus berkembang
          sebagai organisasi dan tak henti menelurkan anggota-anggota yang berprestasi, baik pada bidang
          akademik maupun non-akademik, serta memiliki peran penting dalam dunia organisasi Mahasiswa
          Indonesia Mesir.
        </p>
      </section>

      {/* Video Section */}
      <div className={`mt-8 pt-6 border-t-2 ${
        darkMode ? "border-gray-700" : "border-amber-200"
      }`}>
        <p className={`mb-4 font-semibold ${
          darkMode ? "text-amber-400" : "text-amber-900"
        }`}>
          Tonton video Youtube berikut untuk sejarah Fismaba yang lebih lengkap:
        </p>
        <div className="flex justify-center">
          <div className="border-4 border-amber-700 rounded-lg overflow-hidden shadow-lg">
            <iframe
              width="100%"
              height="315"
              maxWidth="560"
              src="https://www.youtube.com/embed/aZV8f1F4Ud8"
              title="Sejarah Fismaba Mesir"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>

      {/* Credits */}
      <div className={`mt-8 pt-6 border-t-2 text-right text-sm ${
        darkMode ? "border-gray-700 text-amber-300" : "border-amber-200 text-amber-700"
      }`}>
        <p>
          Penulis: <span className={`font-semibold ${darkMode ? "text-amber-400" : "text-amber-900"}`}>
            Gelar Washolil Autho
          </span>
        </p>
        <p>
          Editor: <span className={`font-semibold ${darkMode ? "text-amber-400" : "text-amber-900"}`}>
            Syafil Umam
          </span>
        </p>
      </div>
    </article>
  );
}

// Popular Posts Sidebar Component
function PopularPostsSidebar({ darkMode }) {
  return (
    <section className={`rounded-lg shadow-lg p-5 border-2 ${
      darkMode 
        ? "bg-gray-800 border-gray-700 text-gray-50" 
        : "bg-amber-50 border-amber-200"
    }`}>
      <h3 className={`text-lg font-bold mb-4 border-b-2 pb-2 ${
        darkMode 
          ? "text-amber-400 border-gray-700" 
          : "text-amber-900 border-amber-700"
      }`}>
        🔥 Terpopuler
      </h3>
      <div className="space-y-4">
        {populerPosts.slice(0, 3).map((post) => (
          <div key={post.id} className={`flex gap-3 pb-3 border-b last:border-b-0 ${
            darkMode ? "border-gray-700" : "border-amber-200"
          }`}>
            <img
              src={post.image}
              alt={post.title}
              className="w-20 h-16 object-cover rounded flex-shrink-0 border-2 border-amber-700"
            />
            <div className="flex-1 min-w-0">
              {post.tag && (
                <span className={`inline-block text-xs font-semibold mb-1 px-2 py-0.5 rounded ${
                  darkMode 
                    ? "text-amber-300 bg-gray-700" 
                    : "text-amber-700 bg-amber-100"
                }`}>
                  {post.tag}
                </span>
              )}
              <a
                href={post.url}
                className={`font-semibold text-sm line-clamp-2 transition hover:text-amber-600 ${
                  darkMode ? "text-amber-100" : "text-amber-900"
                }`}
              >
                {post.title}
              </a>
              <p className={`text-xs mt-1 ${
                darkMode ? "text-amber-300" : "text-amber-700"
              }`}>
                {post.date}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

// Rubrik/Labels Sidebar Component
function LabelsSidebar({ darkMode }) {
  return (
    <section className={`rounded-lg shadow-lg p-5 border-2 ${
      darkMode 
        ? "bg-gray-800 border-gray-700 text-gray-50" 
        : "bg-amber-50 border-amber-200"
    }`}>
      <h3 className={`text-lg font-bold mb-4 border-b-2 pb-2 ${
        darkMode 
          ? "text-amber-400 border-gray-700" 
          : "text-amber-900 border-amber-700"
      }`}>
        📚 Rubrik
      </h3>
      <ul className="space-y-2">
        {labels.map((label, idx) => (
          <li key={idx}>
            <a
              href="#"
              className={`flex justify-between items-center transition ${
                darkMode 
                  ? "hover:text-amber-300 text-gray-300" 
                  : "hover:text-amber-700 text-amber-900"
              }`}
            >
              <span className="font-medium">{label.label}</span>
              <span className={`text-xs font-bold px-2.5 py-1 rounded-full ${
                darkMode 
                  ? "bg-gray-700 text-amber-400" 
                  : "bg-amber-700 text-amber-50"
              }`}>
                {label.count}
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Featured Image Sidebar Component
function FeaturedImageSidebar({ darkMode }) {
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
        🏠 Rumah di Seberang Samudra
      </h3>
      <a href="#" className="block border-4 border-amber-700 rounded-lg overflow-hidden">
        <img
          src="https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhq0c1kwTw1zQc0h_soCKvE91oWZ_vFUlFtaeHOU61ywbXTzBsDZNwRFJYShNUydbz3lsd_zXca6fE50slm4vRKkK3dOyTGWhx7uoVCWrHZYyXB1eHI8sWsgM_RGx2youQ_5Peuc31kyhw9vFy-hIoeK15eRyk0axZEAP2S_2sdGOy0jeSBYvnraOENZ76W/w640-h470/IMG_7075.jpg"
          alt="Rumah di Seberang Samudra"
          className="w-full hover:opacity-90 transition"
        />
      </a>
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
                  {socialMedia.map((social, idx) => (
                    <a
                      key={idx}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`flex items-center justify-center w-10 h-10 rounded-full transition text-lg border-2 border-amber-700 ${
                        darkMode 
                          ? "bg-gray-800 hover:bg-amber-700 text-amber-400" 
                          : "bg-amber-800 hover:bg-amber-600 text-amber-50"
                      }`}
                      title={social.name}
                    >
                      {social.icon}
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
        openMenus={openMenus}
        setOpenMenus={setOpenMenus}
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
          </aside>
        </div>
      </main>

      {/* Footer */}
      <Footer darkMode={darkMode} />
    </div>
  );
}