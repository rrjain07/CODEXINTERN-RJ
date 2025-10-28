import { useState } from 'react'
import reactLogo from './assets/react.svg'

import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";

// 🏠 Home Page
function Home() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-cyan-400">
        Welcome Home 🏠
      </h1>
      <p className="mt-4 text-gray-600 max-w-md">
        This is your landing page — built using React Router DOM and styled with Tailwind CSS.
      </p>
    </section>
  );
}

// ℹ️ About Page
function About() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-lime-400">
        About Us 🌿
      </h1>
      <p className="mt-4 text-gray-600 max-w-md">
        We’re learning React routing, component management, and modern UI design using Tailwind.
      </p>
    </section>
  );
}

// 📞 Contact Page
function Contact() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-pink-400">
        Contact Us 💌
      </h1>
      <p className="mt-4 text-gray-600 max-w-md">
        Reach us anytime! This route demonstrates seamless client-side navigation.
      </p>
    </section>
  );
}

// 🚫 404 Page
function NotFound() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[80vh] text-center">
      <h1 className="text-7xl font-extrabold text-red-500">404</h1>
      <p className="text-gray-500 mt-2 text-lg">Oops! Page not found.</p>
      <NavLink
        to="/"
        className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
      >
        Go Home
      </NavLink>
    </section>
  );
}

// 🧭 Main App Component
function App() {
  return (
    <Router>
      {/* ✨ Glassy Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white/20 backdrop-blur-lg border-b border-gray-200 shadow-md z-50">
        <div className="max-w-4xl mx-auto flex justify-center md:justify-between items-center p-4">
          <h1 className="text-xl font-semibold text-gray-800 hidden md:block">
            🌈 React Router Demo
          </h1>
          <div className="flex gap-6">
            {["/", "/about", "/contact"].map((path, index) => {
              const names = ["Home", "About", "Contact"];
              return (
                <NavLink
                  key={path}
                  to={path}
                  end={path === "/"}
                  className={({ isActive }) =>
                    `text-lg font-medium transition ${
                      isActive
                        ? "text-blue-600 border-b-2 border-blue-600 pb-1"
                        : "text-gray-700 hover:text-blue-500"
                    }`
                  }
                >
                  {names[index]}
                </NavLink>
              );
            })}
          </div>
        </div>
      </nav>

      {/* 🧩 Page Routes */}
      <main className="pt-20 px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </Router>
  );
}

export default App;



    




