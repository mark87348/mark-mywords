import React from "react";

export default function About() {
  return (
    <section className="max-w-4xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold mb-4">About Me</h2>
      <p className="mb-4">
        Hi! I'm Mark Barandino, founder of Mark Mywords — Project Savvy.
        With years of experience in system & website development, research,
        and creative design, I help businesses, students, and organizations
        achieve their goals with professional, affordable, and reliable services.
      </p>
      <h3 className="text-xl font-bold mt-6 mb-2">Why Trust Me?</h3>
      <ul className="list-disc pl-6 space-y-2">
        <li>Proven track record of delivering high-quality work</li>
        <li>Affordable rates with student discounts</li>
        <li>Personalized approach for every project</li>
        <li>Professional communication & timely delivery</li>
      </ul>
    </section>
  );
}
