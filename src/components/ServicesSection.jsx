import { services } from "../data/servicesData";
import ServiceCard from "./ServiceCard";

function ServicesSection() {
  return (
    <section id="services" className="section-padding bg-white" aria-labelledby="services-title">
      <div className="container-shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-emerald-700">Salon Services</p>
          <h2 id="services-title" className="mt-3 font-display text-4xl font-bold text-emerald-950 sm:text-5xl">
            Complete care for hair, skin, and grooming
          </h2>
          <p className="mt-5 text-base leading-8 text-slate-600">
            Thoughtful service, refined technique, and high-quality products for every visit.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <ServiceCard key={service.title} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;
