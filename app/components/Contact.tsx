import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

const contacts = [
    {
        label: "GitHub",
        value: "github.com/ramaskuuuy",
        href: "https://github.com/ramaskuuuy",
        icon: <FaGithub size={24}/>,
    },
    {
        label: "LinkedIn",
        value: "linkedin.com/in/muhammad-nur-ramadhani-3a6b91383",
        href: "https://www.linkedin.com/in/muhammad-nur-ramadhani-3a6b91383",
        icon: <FaLinkedin size={24}/>,
    },
    {
        label: "Email",
        value: "mnurramadhani11@gmail.com",
        href: "mailto:mnurramadhani11@gmail.com",
        icon: <FaEnvelope size={24}/>,
    }
];

export default function Contact() {
    return (
        <section id="contact" className="py-24 bg-white">
            <div className="max-w-6xl mx-auto px-6">
                {/* Label */}
                <p className="text-orange-500 font-semibold uppercase tracking-wide text-sm mb-2">
                    Kontak
                </p>
                <h2 className="text-3xl font-bold text-gray-800 mb-12">
                    Hubungi Saya
                </h2>
                < p className="text-gray-500 mb-12 max-w-lg">
                     Saya terbuka untuk peluang baru, kolaborasi proyek, atau sekadar berdiskusi tentang teknologi. Jangan ragu untuk menghubungi saya!
                </p>

                {/* Contact Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                    {contacts.map((contact) => (
                        <a
                            key={contact.label}
                            href={contact.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex flex-col items-center gap-4 bg-gray-50 border border-gray-100 rounded-2xl p-8 hover:border-orange-400 hover:shadow-md transition-all duration-200 group"
                        >
                            <div className="text-gray-400 group-hover:text-orange-500 transition-colors duration-200">
                                {contact.icon}
                            </div>
                            <div className="text-center">
                                <p className="font-semibold text-gray-800 mb-1">
                                        {contact.label}
                                </p>
                                <p className="text-gray-500 text-sm">
                                    {contact.value}
                                </p>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}