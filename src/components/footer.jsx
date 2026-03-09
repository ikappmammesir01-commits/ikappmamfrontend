// components/Footer.jsx
import React from 'react';
import { Mail, Facebook, Instagram, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-800 text-white mt-20">
      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* About */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Fismaba Mesir</h3>
            <p className="text-gray-300 leading-relaxed">
              Lahir dari semangat untuk mewadahi intelektualitas santri di kancah internasional, Safina berfungsi sebagai pusat pengembangan literasi, jurnalistik, dan karya tulis.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-lg font-bold mb-4">Navigasi</h4>
            <ul className="space-y-2 text-gray-300">
              <li>
                <a href="#" className="hover:text-white transition">
                  Taaruf
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Personalia
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Kontak
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition">
                  Kirim Artikel
                </a>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-lg font-bold mb-4">Ikuti Kami</h4>
            <div className="flex gap-4">
              <a
                href="mailto:fismababahrululum@gmail.com"
                className="bg-red-500 hover:bg-red-600 p-3 rounded transition"
              >
                <Mail size={20} />
              </a>
              <a
                href="https://www.facebook.com/fismaba.mesir.45"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 hover:bg-blue-700 p-3 rounded transition"
              >
                <Facebook size={20} />
              </a>
              <a
                href="https://www.instagram.com/fismabamesir_"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-500 hover:bg-pink-600 p-3 rounded transition"
              >
                <Instagram size={20} />
              </a>
              <a
                href="https://www.youtube.com/@fismabamesir"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 p-3 rounded transition"
              >
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <hr className="border-gray-700 mb-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-400">© 2026 Suara Fismaba Timur Tengah. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0 text-gray-400">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Disclaimer
            </a>
            <a href="#" className="hover:text-white transition">
              Terms
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}