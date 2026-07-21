const services = [
  {
    title: "IT Consulting",
    description:
      "Strategic technology guidance to help your organization plan, modernize, and scale its IT infrastructure.",
  },
  {
    title: "Cybersecurity",
    description:
      "Comprehensive security assessments, risk management, and compliance support to protect your mission-critical systems.",
  },
  {
    title: "Cloud Solutions",
    description:
      "Cloud migration, architecture, and management services designed for security, efficiency, and reliability.",
  },
  {
    title: "Governance & Compliance",
    description:
      "Policy development and regulatory compliance support to help your organization meet industry and federal standards.",
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-slate-50 py-20">
      <div className="mx-auto max-w-7xl px-8">
        <div className="text-center mb-14">
          <h2 className="text-3xl font-bold text-slate-900 sm:text-4xl">
            Our Services
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            We deliver tailored solutions that help organizations operate
            securely, efficiently, and with confidence.
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="rounded-xl bg-white p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-semibold text-slate-900 mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-slate-600">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}