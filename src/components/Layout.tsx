import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Hammer } from 'lucide-react';
import React, { useState } from 'react';
import AdSpace from './AdSpace';

export default function Layout({ children }: { children: React.ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tools', path: '/tools' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-600 selection:text-white">
      {/* AdSense Top Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <AdSpace type="banner" className="!my-4" />
      </div>

      <nav className="sticky top-0 z-50 bg-black/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center space-x-2 group">
                <Hammer className="text-red-600 group-hover:rotate-12 transition-transform" />
                <span className="text-xl font-bold tracking-tighter">
                  SHERU'S <span className="text-red-600">TOOLS</span>
                </span>
              </Link>
            </div>
            
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`${
                      isActive(link.path)
                        ? 'text-red-600'
                        : 'text-zinc-300 hover:text-red-500'
                    } px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200`}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-zinc-400 hover:text-white p-2"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-zinc-900 border-b border-zinc-800">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={`${
                    isActive(link.path)
                      ? 'bg-zinc-800 text-red-600'
                      : 'text-zinc-300 hover:bg-zinc-800 hover:text-red-500'
                  } block px-3 py-2 rounded-md text-base font-medium transition-all`}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>
        )}
      </nav>

      <main>{children}</main>

      <footer className="bg-zinc-900 border-t border-zinc-800 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-4">
                <Hammer className="text-red-600" />
                <span className="text-xl font-bold tracking-tighter">
                  SHERU'S <span className="text-red-600">TOOLS</span>
                </span>
              </Link>
              <p className="text-zinc-400 text-sm max-w-sm">
                The ultimate destination for free, fast, and secure online PDF and image manipulation tools. 
                Built for professionals and casual users alike.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link to="/" className="hover:text-red-500 transition-colors">Home</Link></li>
                <li><Link to="/tools" className="hover:text-red-500 transition-colors">All Tools</Link></li>
                <li><Link to="/about" className="hover:text-red-500 transition-colors">About Us</Link></li>
                <li><Link to="/contact" className="hover:text-red-500 transition-colors">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><Link to="/privacy" className="hover:text-red-500 transition-colors">Privacy Policy</Link></li>
                <li><Link to="/terms" className="hover:text-red-500 transition-colors">Terms & Conditions</Link></li>
                <li><Link to="/disclaimer" className="hover:text-red-500 transition-colors">Disclaimer</Link></li>
              </ul>
            </div>
          </div>
          
          {/* AdSense Footer */}
          <AdSpace type="footer" />

          <div className="border-t border-zinc-800 pt-8 text-center text-zinc-500 text-xs">
            <p>&copy; {new Date().getFullYear()} Sheru's Tools. All rights reserved. Optimized for speed and security.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
