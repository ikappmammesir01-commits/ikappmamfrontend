// components/ContentSection.jsx
import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function ContentSection() {
  const [activeTab, setActiveTab] = useState('all');

  const posts = [
    {
      id: 1,
      title: 'Lantik Pengurus Fismaba Mesir, Ketua Umum PP IKABU: Teladani Semangat Perjuangan Mbah Wahab',
      category: 'Warta',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIMysAZuN-g8Ff5KQL_Vi10Rymv_bUksia47AHFVD8Sanvbl6q1Q7cGtQqhwqEZY1zaQ7mgpW0_rUh61wMXCFqlci-9AlHDR1UjXjNOdHQNv84cxHXaPXCvvBjEFir9V-nHTRcFKaJ3sMdNRr-ZPfjlWZooe5p5mRXIwYA4F4h43YV7aXvv6VbpmDgBMNt/w326-h194-p-k-no-nu-rw/WhatsApp%20Image%202026-02-13%20at%2021.00.00.jpeg',
      author: 'Fismaba Mesir',
      date: 'Februari 14, 2026',
      excerpt: 'Perayaan pelantikan pengurus baru Fismaba Mesir menandai babak baru organisasi dalam melanjutkan perjuangan.',
    },
    {
      id: 2,
      title: 'Iqra di Era Algoritma: Mengembalikan Nurani yang Terkoyak Modernisasi',
      category: 'Ngopi',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhv8qin2LCA6xAaTJ-S99GHyzrnQNIfyGPMQQFtGBxZqH6WBFZft-UBqh56mkPCdjgBD9E_rEagP1_IcUPtZyKlaE4jJDs0423T-f75uUzZYLu0Th3IKbhscDs2lUwnCF4W9uM4u_lDzgta4slSYK7Xty2GgNPzoDxdmupMZVmqU9RFMsg0kYeXyZ5XLtyo/w108-h75-p-k-no-nu-rw/df870ab3582548cc9732f7ae21df3f95.webp',
      author: 'Penulis',
      date: 'Februari 12, 2026',
      excerpt: 'Refleksi tentang pentingnya membaca di era digital yang serba cepat ini.',
    },
    {
      id: 3,
      title: 'Maqâshid Asy-Syarî\'ah sebagai Titik Temu Antarmazhab',
      category: 'Syawir',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEgEOOYPK6wOBxM08kXPSJidPo8SZXHBMrfF85B9g2DA5_FRbqfIlVNqbm7QAqMJc6DupJ5VMsB74RDVkmBVI1lDX-i6QuVSovW98OrljIO2fhztVwasFzxyHvKjYm-L62ydojS4VdEd0UjoGe1T5SrHOyv944rLnzByLQYMWjHGunL0qYXNVp2Q1lHHFXO4/w108-h75-p-k-no-nu-rw/solve-2636254_1920.jpg',
      author: 'Penulis',
      date: 'Februari 28, 2024',
      excerpt: 'Diskusi mendalam tentang maqashid syariah sebagai pertemuan berbagai mazhab.',
    },
    {
      id: 4,
      title: 'LPJ dan Pemilihan Ketua Baru; Regenerasi Menuju Fismaba yang Lebih Maju',
      category: 'Warta',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhq0c1kwTw1zQc0h_soCKvE91oWZ_vFUlFtaeHOU61ywbXTzBsDZNwRFJYShNUydbz3lsd_zXca6fE50slm4vRKkK3dOyTGWhx7uoVCWrHZYyXB1eHI8sWsgM_RGx2youQ_5Peuc31kyhw9vFy-hIoeK15eRyk0axZEAP2S_2sdGOy0jeSBYvnraOENZ76W/w72-h72-p-k-no-nu/IMG_7075.jpg',
      author: 'Fismaba Mesir',
      date: 'November 27, 2023',
      excerpt: 'Laporan pertanggungjawaban dan pemilihan ketua baru menandai era baru.',
    },
  ];

  return (
    <div className="space-y-12">
      {/* Section Title */}
      <div className="flex items-center justify-between">
        <h2 className="text-4xl font-bold">Artikel Terbaru</h2>
        <a href="#" className="flex items-center gap-2 text-blue-500 hover:text-blue-600 font-semibold">
          Lihat Semua
          <ArrowRight size={20} />
        </a>
      </div>

      {/* Grid Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl overflow-hidden transition duration-300 cursor-pointer group"
          >
            {/* Image */}
            <div className="relative overflow-hidden h-48">
              <img
                src={post.image}
                alt={post.title}
                className="w-full h-full object-cover group-hover:scale-110 transition duration-300"
              />
              <span className="absolute top-4 left-4 bg-blue-500 text-white text-xs font-bold px-3 py-1 rounded">
                {post.category}
              </span>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3 line-clamp-2 group-hover:text-blue-500 transition">
                {post.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                {post.excerpt}
              </p>
              <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>{post.author}</span>
                <span>{post.date}</span>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center">
        <button className="px-8 py-3 bg-blue-500 text-white rounded font-semibold hover:bg-blue-600 transition">
          Muat Lebih Banyak
        </button>
      </div>
    </div>
  );
}