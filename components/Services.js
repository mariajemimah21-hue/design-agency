import ServiceCard from "./ServiceCard";

const services = [
  { icon: "🎨", title: "UI/UX Design", description: "Interfaces that are simple to use." },
  { icon: "💻", title: "Web Development", description: "Fast websites that work on any device." },
  { icon: "✨", title: "Branding", description: "Identities people remember." },
  { icon: "📈", title: "Digital Marketing", description: "Campaigns that reach the right people." },
];

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-center text-3xl font-bold">Our Services</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {services.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>
    </section>
  );
}