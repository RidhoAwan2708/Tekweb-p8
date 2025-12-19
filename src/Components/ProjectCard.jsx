export default function ProjectCard({ image, title, desc }) {
  return (
    <article className="bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition p-4">
      <img
        src={image}
        alt={title}
        className="w-full h-48 object-cover rounded-lg mb-4"
      />
      <h3 className="text-xl font-semibold text-blue-600">{title}</h3>
      <p className="text-gray-600 mt-2 mb-3">{desc}</p>
      <button className="text-white bg-blue-600 px-4 py-2 rounded-lg hover:bg-blue-700 transition">
        Lihat
      </button>
    </article>
  );
}
