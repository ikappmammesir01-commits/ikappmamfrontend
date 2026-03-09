// components/Sidebar.jsx
import React from 'react';
import { Mail, Facebook, Instagram, Youtube, Wind, TrendingUp } from 'lucide-react';

export default function Sidebar() {
  const popularPosts = [
    {
      id: 1,
      title: 'Lantik Pengurus Fismaba Mesir',
      category: 'Warta',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEiIMysAZuN-g8Ff5KQL_Vi10Rymv_bUksia47AHFVD8Sanvbl6q1Q7cGtQqhwqEZY1zaQ7mgpW0_rUh61wMXCFqlci-9AlHDR1UjXjNOdHQNv84cxHXaPXCvvBjEFir9V-nHTRcFKaJ3sMdNRr-ZPfjlWZooe5p5mRXIwYA4F4h43YV7aXvv6VbpmDgBMNt/w326-h194-p-k-no-nu-rw/WhatsApp%20Image%202026-02-13%20at%2021.00.00.jpeg',
      date: 'Feb 14, 2026',
    },
    {
      id: 2,
      title: 'Iqra di Era Algoritma',
      image: 'https://blogger.googleusercontent.com/img/b/R29vZ2xl/AVvXsEhv8qin2LCA6xAaTJ-S99GHyzrnQNIfyGPMQQFtGBxZqH6WBFZft-UBqh56mkPCdjgBD9E_rEagP1_IcUPtZyKlaE4jJDs0423T-f75uUzZYLu0Th3IKbhscDs2lUwnCF4W9uM4u_lDzgta4slSYK7Xty2GgNPzoDxdmupMZVmqU9RFMsg0kYeXyZ5XLtyo/w108-h75-p-k-no-nu-rw/df870ab3582548cc9732f7ae21df3f95.webp',
      date: 'Feb 12, 2026',
    },
  ];

  const categories = [
    { name: 'Jama\'', count: 11 },
    { name: 'Menara Azhar', count: 3 },
    { name: 'Ngopi', count: 20 },
    { name: 'Sawarma', count: 3 },
    { name: 'Syawir', count: 14 },
    { name: 'Warta', count: 35 },
  ];

  return (
    <div className="space-y-8">
      {/* Ad Banner */}
      <div className="bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-lg p-6 h-48 flex items-center justify-center">
        <div className="text-center">
          <p className="text-sm opacity-90 mb-2">Iklan</p>
          <p className="text-lg font-semibold">Ruang Iklan Tersedia</p>
        </div>
      </div>

      {/* Popular Posts */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-2xl font-bold mb-6 flex items-center gap-2">
          <TrendingUp size={24} />
          Terpopuler
        </h3>
        <div className="space-y-6">
          {/* Featured Popular */}
          <div className="mb-6">
            <div className="relative overflow-hidden rounded-lg h-32 mb-3">
              <img
                src={popularPosts[0].image}
                alt={popularPosts[0].title}
                className="w-full h-full object-cover hover:scale-105 transition"
              />
            </div>
            <span className="inline-block bg-blue-500 text-white text-xs px-2 py-1 rounded mb-2">
              {popularPosts[0].category}
            </span>
            <h4 className="font-bold text-lg mb-2 line-clamp-2 hover:text-blue-500 cursor-pointer">
              {popularPosts[0].title}
            </h4>
            <p className="text-sm text-gray-500">{popularPosts[0].date}</p>
          </div>

          <hr className="dark:border-gray-700" />

          {/* Other Popular Posts */}
          {popularPosts.slice(1).map((post) => (
            <div key={post.id}>
              <div className="flex gap-4">
                <div className="relative overflow-hidden rounded w-20 h-16 flex-shrink-0">
                  <img
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <h4 className="font-bold text-sm line-clamp-2 hover:text-blue-500 cursor-pointer">
                    {post.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-1">{post.date}</p>
                </div>
              </div>
              <hr className="my-4 dark:border-gray-700" />
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-2xl font-bold mb-6">Rubrik</h3>
        <div className="space-y-3">
          {categories.map((cat, idx) => (
            <a
              key={idx}
              href="#"
              className="flex items-center justify-between p-3 rounded hover:bg-blue-100 dark:hover:bg-blue-900 transition cursor-pointer"
            >
              <span className="font-medium">{cat.name}</span>
              <span className="bg-blue-500 text-white text-xs px-2 py-1 rounded">
                {cat.count}
              </span>
            </a>
          ))}
        </div>
      </div>

      {/* Social Media */}
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6">
        <h3 className="text-2xl font-bold mb-6">Ikuti Kami</h3>
        <div className="grid grid-cols-2 gap-4">
          <a
            href="mailto:fismababahrululum@gmail.com"
            className="flex items-center justify-center gap-2 bg-red-500 text-white p-3 rounded hover:bg-red-600 transition"
          >
            <Mail size={20} />
            <span>Email</span>
          </a>
          <a
            href="https://www.facebook.com/fismaba.mesir.45"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-blue-600 text-white p-3 rounded hover:bg-blue-700 transition"
          >
            <Facebook size={20} />
            <span>Facebook</span>
          </a>
          <a
            href="https://www.instagram.com/fismabamesir_"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-pink-500 text-white p-3 rounded hover:bg-pink-600 transition col-span-2"
          >
            <Instagram size={20} />
            <span>Instagram</span>
          </a>
          <a
            href="https://www.youtube.com/@fismabamesir"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-2 bg-red-600 text-white p-3 rounded hover:bg-red-700 transition col-span-2"
          >
            <Youtube size={20} />
            <span>YouTube</span>
          </a>
        </div>
      </div>
    </div>
  );
}