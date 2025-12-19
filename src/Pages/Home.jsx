import foto from "../assets/ftridho.jpg";

export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center gap-6 mt-12">
      {/* Foto Profil */}
      <img
        src={foto}
        alt="Ridho Kurniawan"
        className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-full shadow-md border-2 border-blue-500"
      />

      {/* Deskripsi */}
      <div className="text-center md:text-left">
        <h2 className="text-xl md:text-2xl font-bold mb-2 text-gray-800">
          Halo, Saya Ridho Kurniawan
        </h2>
        <p className="text-sm text-gray-600 leading-relaxed">
          Saya adalah mahasiswa{" "}
          <span className="font-semibold text-blue-600">
            Sistem Informasi (UAD)
          </span>{" "}
          yang tertarik pada pengembangan website modern dan interaktif.
        </p>
      </div>
    </section>
  );
}
