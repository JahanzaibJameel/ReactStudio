import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { currentUser, logout, theme, setTheme } = useAuth();
  const nav = useNavigate();
  const [open, setOpen] = useState(false);

  const onLogout = () => {
    logout();
    nav("/");
  };

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");

  return (
    <header className="sticky top-0 z-30">
      <div className="container mx-auto">
        <div className="flex items-center justify-between py-4">
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl glass flex items-center justify-center text-white" style={{ background: 'linear-gradient(135deg,#7c3aed,#06b6d4)' }}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 2L3 6v6c0 5 3 9 9 10 6-1 9-5 9-10V6l-9-4z" fill="white"/></svg>
              </div>
              <div>
                <div className="text-lg font-bold text-gray-900 dark:text-gray-100">ReactStudio</div>
                <div className="text-xs text-muted">Posts • Admin • Demo</div>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to="/" className="text-sm text-muted hover:text-gray-800 dark:hover:text-white">Home</Link>
            <Link to="/create" className="text-sm text-muted hover:text-gray-800 dark:hover:text-white">Create</Link>
            {currentUser && currentUser.role === "admin" && (
              <Link to="/admin" className="text-sm text-muted hover:text-gray-800 dark:hover:text-white">Admin</Link>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button onClick={toggleTheme} className="btn bg-white/60 dark:bg-gray-700/50 glass border border-white/10">
              {theme === "dark" ? "🌙" : "🌞"}
            </button>

            {currentUser ? (
              <>
                <Link to="/profile" className="hidden sm:inline-flex items-center gap-2 btn glass border">
                  <div className="w-8 h-8 rounded-full bg-indigo-500 text-white flex items-center justify-center text-sm">{(currentUser.name || "U").charAt(0)}</div>
                  <div className="text-sm">{currentUser.name}</div>
                </Link>
                <button onClick={onLogout} className="btn bg-red-500 text-white hidden sm:inline-flex">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn border glass">Login</Link>
                <Link to="/register" className="btn bg-indigo-600 text-white">Register</Link>
              </>
            )}

            {/* mobile menu */}
            <button onClick={() => setOpen(!open)} className="md:hidden ml-2 p-2">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
            </button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden bg-white/60 dark:bg-black/40 glass rounded-lg p-4 mt-2">
            <Link to="/" className="block py-2">Home</Link>
            <Link to="/create" className="block py-2">Create</Link>
            {currentUser && currentUser.role === "admin" && <Link to="/admin" className="block py-2">Admin</Link>}
            <div className="border-t mt-2 pt-2 flex gap-2">
              {currentUser ? <button onClick={onLogout} className="btn bg-red-500 text-white w-full">Logout</button> : (
                <>
                  <Link to="/login" className="btn w-full border">Login</Link>
                  <Link to="/register" className="btn w-full bg-indigo-600 text-white">Register</Link>
                </>
              )}
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
