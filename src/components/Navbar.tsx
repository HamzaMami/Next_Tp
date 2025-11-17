"use client";
import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";

type NavbarProps = {
  readonly links: readonly { readonly name: string; readonly href: string }[];
};

export default function Navbar({ links }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const token = localStorage.getItem("token");
    setIsLoggedIn(!!token);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    router.push("/");
  };

  return (
    <nav className="bg-blue-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold">
          MonSite
        </Link>

        {/* Menu Desktop */}
        <div className="hidden md:flex space-x-6 items-center">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="hover:text-gray-200"
            >
              {link.name}
            </Link>
          ))}

          {/* Auth buttons */}
          {isLoggedIn ? (
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-4 py-1 rounded font-semibold hover:bg-red-600 transition"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="bg-white text-blue-600 px-4 py-1 rounded font-semibold hover:bg-gray-100 transition"
            >
              Login
            </Link>
          )}
        </div>

        {/* Bouton menu mobile */}
        <button
          className="md:hidden text-white text-2xl"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Menu mobile"
        >
          ☰
        </button>
      </div>

      {/* Menu mobile */}
      {isOpen && (
        <div className="md:hidden bg-blue-500 px-4 pb-4 space-y-2">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="block"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          {/* Auth buttons for mobile */}
          {isLoggedIn ? (
            <button
              onClick={() => {
                handleLogout();
                setIsOpen(false);
              }}
              className="block w-full bg-red-500 text-white px-3 py-1 rounded text-center font-semibold"
            >
              Logout
            </button>
          ) : (
            <Link
              href="/login"
              className="block bg-white text-blue-600 px-3 py-1 rounded text-center font-semibold"
              onClick={() => setIsOpen(false)}
            >
              Login
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
