import Image from "next/image";

const projects = [
  { title: "Bloom Café Rebrand", image: "/work1.jpg" },
  { title: "Orbit Fitness App", image: "/work2.jpg" },
  { title: "Terra Travel Website", image: "/work3.jpg" },
];

export default function Portfolio() {
  return (
    <section id="work" className="mx-auto max-w-6xl px-6 py-12">
      <h2 className="text-center text-3xl font-bold">Our Work</h2>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((project) => (
          <div key={project.title} className="group overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800">
            <div className="relative aspect-4/3 overflow-hidden">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-110"
              />
            </div>
            <h3 className="p-4 font-semibold">{project.title}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}