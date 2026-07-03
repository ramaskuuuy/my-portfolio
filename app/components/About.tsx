import {Github, Linkedin, Mail} from "lucide-react";

export default function About() {
    return (
        <section id="about" className="py-24 bg-gray-50">
            <div className="max-w-6xl mx-auto px-6">
                {/* label*/}
                <p className="text-orange-500 font-semibold uppercase tracking-wide text-sm mb-2">
                    Tentang
                </p>
                <h2 className="text-3xl font-bold text-gray-800 mb-12">
                    Tentang Saya
                </h2>
                <div className="flex flex-col md:flex-row gap-12">
                    {/* left text */}
                    <div className="flex-1">
                        <p className="text-gray-600 leading-relaxed mb-6">
                            Saya adalah seorang Pengembang Perangkat Lunak yang termotivasioleh tantangan untuk mengubah ide-ide kompleks menjadi solusi digital yang fungsional, bermanfaat, terbarukan dan berpusat pada pengguna.Dengan fokus di bidang DevOps, Web Development, dan AI,msaya terus belajar dan mengembangkan diri untuk memberikan solusi terbaik di setiap proyek yang saya kerjakan.
                        </p>
                        <p className="text-black-600 font-semibold leading-relaxed mb-6">
                             Temukan saya di
                        </p>
                        {/* social media */}
                        <div className="flex space-x-4">
                            <a href="https://github.com/ramaskuuuy" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-orange-500">
                                <Github />
                            </a>
                            <a href="https://www.linkedin.com/in/muhammad-nur-ramadhani-3a6b91383" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-orange-500">
                                <Linkedin />
                            </a>
                            <a href="mailto:mnurramadhani11@gmail.com" className="text-gray-600 hover:text-orange-500">
                                <Mail />
                            </a>
                        </div>
                    </div>
                    {/* Contact information (right side) */}
                    <div className="md:w-64">
                        <p className="text-sm font-semibold text-gray-700 uppercase tracking-wide mb-4">
                            Info Kontak
                        </p>
                        <div className="flex flex-col gap-3">
                            <div className="flex items-center gap-2 text-gray-600">
                                <Mail size={16} className="text-orange-500"/>
                                <span className="text-sm">mnurramadhani11@gmail.com</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                                <span className="text-orange-500 text-base">📍</span>
                                <span className="text-sm">Indonesia, Jawa Tengah, purwokerto</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
