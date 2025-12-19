import ProjectCard from "../Components/ProjectCard.jsx";

const projects = [
  {
    id: 1,
    title: "E-Commerce Website",
    desc: "Platform jual beli online dengan fitur lengkap dan desain modern.",
    image: "https://images.pexels.com/photos/3184465/pexels-photo-3184465.jpeg",
  },
  {
    id: 2,
    title: "Mobile Banking App",
    desc: "Aplikasi perbankan mobile dengan interface user-friendly.",
    image: "https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg",
  },
  {
    id: 3,
    title: "Creative Portfolio",
    desc: "Website portofolio untuk menampilkan karya desain.",
    image: "https://images.pexels.com/photos/3184656/pexels-photo-3184656.jpeg",
  },
];

export default function Projects() {
  return (
    <section className="mt-16">
      <h2 className="text-xl md:text-2xl font-bold mb-8 text-gray-800 text-center">
        Project Saya
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            title={project.title}
            desc={project.desc}
            image={project.image}
          />
        ))}
      </div>
    </section>
  );
}
