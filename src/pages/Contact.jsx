import React from "react";

export default function Contact() {
  return (
    <section className="max-w-4xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold mb-6">Contact Me</h2>
      <form
        action="https://formspree.io/f/YOUR_FORM_ID"
        method="POST"
        className="space-y-4 bg-gray-100 p-6 rounded-lg shadow"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          required
          className="w-full p-3 border rounded"
        />
        <input
          type="email"
          name="_replyto"
          placeholder="Your Email"
          required
          className="w-full p-3 border rounded"
        />
        <textarea
          name="message"
          placeholder="Your Message"
          required
          className="w-full p-3 border rounded"
          rows="5"
        ></textarea>
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded hover:bg-blue-500"
        >
          Send Message
        </button>
      </form>

      <div className="mt-6">
        <p>Email: <a href="mailto:markbarandino2@gmail.com" className="text-blue-600">markbarandino2@gmail.com</a></p>
        <p>Call/Text: <a href="tel:09630971085" className="text-blue-600">0963 0971 085</a></p>
      </div>
    </section>
  );
}
