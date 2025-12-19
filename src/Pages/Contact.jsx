export default function Contact() {
  return (
    <section className="mt-16 mb-20">
      {/* Judul */}
      <h2 className="text-xl md:text-2xl font-bold mb-8 text-gray-800 text-center">
        Hubungi Saya
      </h2>

      {/* Grid Kontak */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 text-center">
        {/* Email */}
        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-base font-semibold text-gray-700">Email</h3>
          <p className="text-blue-600 mt-2 text-sm">
            ridho.kurniawan@email.com
          </p>
        </div>

        {/* WhatsApp */}
        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-base font-semibold text-gray-700">WhatsApp</h3>
          <p className="text-blue-600 mt-2 text-sm">
            +62 812 3456 7890
          </p>
        </div>

        {/* Lokasi */}
        <div className="bg-white p-5 rounded-lg shadow">
          <h3 className="text-base font-semibold text-gray-700">Lokasi</h3>
          <p className="text-gray-600 mt-2 text-sm">
            Palembang, Indonesia
          </p>
        </div>
      </div>
    </section>
  );
}
