import React from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.png";  // adjust the path if needed

export default function Home() {
  return (
    <section className="text-center py-16 px-6 bg-gradient-to-r from-blue-500 to-indigo-600 text-white">
      <img src={logo} alt="Mark Mywords Logo" className="mx-auto mb-6 w-32 h-auto" />
      <h2 className="text-4xl font-bold mb-4">Welcome to Mark Mywords — Project Savvy</h2>
      <p className="mb-6 text-lg max-w-2xl mx-auto">
        We offer professional services at affordable rates — including student pricing!
      </p>
      <Link
        to="/services"
        className="bg-yellow-400 hover:bg-yellow-300 text-black px-6 py-3 rounded-lg font-bold"
      >
        View Our Services
      </Link>
    </section>
  );
}

