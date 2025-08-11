import React from "react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-4 text-center">
      <p>© {new Date().getFullYear()} Mark Mywords — Project Savvy. All rights reserved.</p>
    </footer>
  );
}
