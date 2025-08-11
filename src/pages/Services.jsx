import React from "react";

export default function Services() {
  const services = [
    "System Development",
    "Website Development",
    "Business Proposal",
    "Business Plan",
    "Research/Study",
    "Map/Logo Design",
    "Academic Works",
    "Budgetary",
    "School Works Related",
  ];

  return (
    <section className="max-w-5xl mx-auto py-12 px-6">
      <h2 className="text-3xl font-bold mb-8 text-center">Our Services</h2>
      <ul className="grid md:grid-cols-2 gap-6">
        {services.map((service, index) => (
          <li key={index} className="p-6 bg-gray-100 shadow rounded-lg hover:bg-blue-50">
            {service}
          </li>
        ))}
      </ul>
      <div className="mt-8 p-6 bg-yellow-100 border-l-4 border-yellow-500">
        <h3 className="font-bold">🎓 Student Price Available!</h3>
        <p>Special discounts for students — just show your valid student ID.</p>
      </div>
    </section>
  );
}
