import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "Booking Lapangan API",
    description:
      "Repository website booking lapangan olahraga dengan fitur manajemen jadwal, pemesanan, dan pembayaran secara online.",
    techStack: ["Laravel", "Next.js", "MySQL", "REST API"],
    github: "https://github.com/ramaskuuuy/booking-lapangan-api",
    demo: null,
  },
  {
    title: "Kalkulator Kombinatorik",
    description:
      "Aplikasi kalkulator kombinatorik berbasis Python untuk menghitung permutasi, kombinasi, dan operasi matematika diskrit lainnya.",
    techStack: ["Python"],
    github: "https://github.com/ramaskuuuy/tugas_besar_AKA_GA_NAMANYA",
    demo: null,
  },
  {
    title: "Aplikasi Manajemen Rental Kendaraan",
    description:
      "Aplikasi berbasis web untuk manajemen rental kendaraan, mencakup pengelolaan armada, pemesanan, dan laporan transaksi.",
    techStack: ["Java", "HTML", "CSS"],
    github: "https://github.com/Rizkihy0/Tubes-PBO",
    demo: null,
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-24 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">

        {/* Label */}
        <p className="text-orange-500 font-semibold uppercase tracking-widest text-sm mb-2">
          Portofolio
        </p>
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl font-bold text-gray-800">
            Proyek Terbaru
          </h2>
        </div>

        {/* Grid Projects */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project) => (
            <div
              key={project.title}
              className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col justify-between hover:border-orange-300 hover:shadow-md transition-all duration-200"
            >
              {/* Atas - Judul & Deskripsi */}
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-3">
                  {project.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="bg-orange-50 text-orange-500 border border-orange-200 text-xs px-3 py-1 rounded-full"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bawah - Buttons */}
              <div className="flex gap-3">
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-gray-300 hover:border-orange-500 hover:text-orange-500 text-gray-600 px-4 py-2 rounded-full text-sm transition-colors duration-200"
                  >
                    <FaGithub size={14} />
                    Kode
                  </a>
                )}
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"       
                    className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-full text-sm transition-colors duration-200"
                  >
                    <FaExternalLinkAlt size={12} />
                    Demo
                  </a>
                )}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}