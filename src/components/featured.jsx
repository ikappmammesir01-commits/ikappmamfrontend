// components/Featured.jsx
import React from 'react';
import { Play } from 'lucide-react';

export default function Featured() {
  const featuredPosts = [
    {
      id: 1,
      title: 'Sejarah Singkat Fismaba Mesir',
      category: 'Warta',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhRYdzaGuXFTh93mqOXY3W_FMtAFKbu-Vcfac3eS0K0W5TVZTUFld9BI3gGZdRJKhhVbUFJsy0mBdWArFxGhxsoSOLORd7HyYQtp-o3GR-tYsyhN3hXBp3mBaaj1Ehs5vvarSZRRBqnWa52hbNVbUYKDAXE33zrahYu24CuZ4hcrr6-dL2xL2xCU0YKA9oQ/w640-h470/WhatsApp%20Image%202023-07-21%20at%2022.32.35_waifu2x_photo_noise3_scale%20(1).png',
      author: 'Fismaba Mesir',
      date: 'Februari 14, 2026',
    },
  ];

  return (
    <section className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Featured Image */}
          <div className="relative group overflow-hidden rounded-lg h-96">
            <img
              src={featuredPosts[0].image}
              alt={featuredPosts[0].title}
              className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
            />
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition"></div>
          </div>

          {/* Featured Content */}
          <div>
            <span className="inline-block bg-blue-400 text-white px-4 py-1 rounded text-sm font-semibold mb-4">
              {featuredPosts[0].category}
            </span>
            <h1 className="text-4xl font-bold mb-4 leading-tight">
              {featuredPosts[0].title}
            </h1>
            <div className="flex items-center gap-4 text-gray-100 mb-6">
              <span>{featuredPosts[0].author}</span>
              <span>-</span>
              <span>{featuredPosts[0].date}</span>
            </div>
            <p className="text-gray-100 mb-6 leading-relaxed">
              Forum Informasi Silaturahmi Mahasiswa dan Alumni Bahrul Ulum Mesir merupakan organisasi mahasiswa Al-Azhar yang bersegmentasi kekeluargaan dan sosial kemasyarakatan.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded font-semibold hover:bg-gray-100 transition">
              Baca Selengkapnya
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}