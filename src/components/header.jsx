// components/Header.jsx
import React, { useState } from 'react';
import { Menu, Moon, Search, X } from 'lucide-react';

export default function Header({ darkMode, setDarkMode, searchOpen, setSearchOpen }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const menuItems = [
    { label: 'Profil', submenu: ['Bahrul Ulum', 'Fismaba Mesir', 'Safina'] },
    { label: 'Informasi', submenu: ['Agenda Kegiatan', 'Niskala'] },
    { label: 'Jama\'', href: '#' },
    { label: 'Menara Azhar', href: '#' },
    { label: 'Ngopi', href: '#' },
    { label: 'Sawarma', href: '#' },
    { label: 'Syawir', submenu: ['Maqashid Syari\'ah', 'Thariq Ila Turats'] },
    { label: 'Warta', href: '#' },
  ];

  return (
    <header className={`sticky top-0 z-50 ${darkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'} shadow-md`}>
      {/* Top Border */}
      <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-600"></div>

      {/* Header Content */}
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-4">
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden">
            <Menu size={24} />
          </button>
          <div className="text-2xl font-bold">
            <span className="text-blue-500">Fismaba</span> Mesir
          </div>
        </div>

        {/* Navigation */}
        <nav className="hidden lg:flex gap-8 flex-1 ml-12">
          {menuItems.map((item, idx) => (
            <div key={idx} className="relative group">
              <button className="hover:text-blue-500 transition font-medium">
                {item.label}
              </button>
              {item.submenu && (
                <div className={`absolute top-full left-0 mt-2 w-48 rounded shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition ${darkMode ? 'bg-gray-700' : 'bg-white'}`}>
                  {item.submenu.map((sub, i) => (
                    <button key={i} className="block w-full text-left px-4 py-2 hover:bg-blue-500 hover:text-white">
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        {/* Right Icons */}
        <div className="flex items-center gap-4">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <Moon size={20} />
          </button>
          <button onClick={() => setSearchOpen(!searchOpen)} className="p-2 rounded hover:bg-gray-200 dark:hover:bg-gray-700">
            <Search size={20} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-t ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} p-4`}>
          {menuItems.map((item, idx) => (
            <div key={idx} className="py-2">
              <button className="font-medium w-full text-left">
                {item.label}
              </button>
              {item.submenu && (
                <div className="ml-4 mt-2 space-y-1">
                  {item.submenu.map((sub, i) => (
                    <button key={i} className="block w-full text-left text-sm py-1 hover:text-blue-500">
                      {sub}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 flex items-start justify-center pt-20">
          <div className={`w-96 rounded-lg ${darkMode ? 'bg-gray-800' : 'bg-white'} p-6 shadow-xl`}>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Telusuri</h2>
              <button onClick={() => setSearchOpen(false)}>
                <X size={24} />
              </button>
            </div>
            <input
              type="text"
              placeholder="Cari artikel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full px-4 py-2 rounded border ${darkMode ? 'bg-gray-700 border-gray-600' : 'bg-gray-100 border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              autoFocus
            />
          </div>
        </div>
      )}
    </header>
  );
}