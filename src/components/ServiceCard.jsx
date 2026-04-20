function ServiceCard({ service }) {
  return (
    <article className="group overflow-hidden rounded-lg border border-emerald-950/10 bg-white shadow-sm shadow-emerald-950/5 transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-950/12">
      <div className="relative h-48 overflow-hidden">
        <img
          src={service.image}
          alt={`${service.title} service`}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-white/95 text-sm font-bold tracking-wide text-emerald-900 shadow-lg">
          {service.icon}
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-2xl font-bold text-emerald-950">{service.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-600">{service.description}</p>
      </div>
    </article>
  );
}

export default ServiceCard;
