import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="text-center py-16 px-6">
      <h2 className="text-4xl font-bold mb-4">404 - Page Not Found</h2>
      <Link to="/" className="text-blue-600">Go back home</Link>
    </section>
  );
}
