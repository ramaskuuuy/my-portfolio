import Image from "next/image";

export default function Hero() {
    return (
        <section id="home" 
        className="min-h-screen bg-white flex items-center pt-16">
            <div className="max-w-6xl mx-auto px-6 w-full flex flex-col-reverse md:flex-row items-center justify-between gap-12">
                {/* Text kiri */}
                <div className="flex-1 ">
                    {/* badge*/}
                    <div className="inline-flex items-center gap-2 bg-orange-100 border border-orange-200 text-orange-500 text-sm px-4 py-2 rounded-full mb-6">
                        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                        Tersedia untuk proyek baru
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight mb-3">
                        Halo, saya {" "} 
                        <span className="text-orange-500">Muhammad Nur Ramadhani</span>
                    </h1>
                    {/*headline*/}
                    <p className="text-gray-600 text-lg mb-6">
                        DevOps | Web Developer | AI Enthusiast
                    </p>
                    {/*description*/}
                    <p className="text-gray-600 text-base mb-8">
                        Saya adalah seorang profesional yang berfokus pada pengembangan perangkat lunak dan operasional sistem. Dengan pengalaman dalam berbagai teknologi, saya siap membantu Anda mewujudkan ide Anda menjadi realitas.
                    </p>
                    {/* CTA button */}
                    <div className="flex gap-4">
                        <a
                            href="#projects"
                            className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-full font-medium transition-colors duration-200"
                        >
                            Lihat Proyek 
                        </a>
                        <a
                            href="#contact"
                            className="bg-gray-200 hover:bg-gray-300 text-gray-800 px-6 py-3 rounded-full font-medium transition-colors duration-200"
                        >
                            Hubungi Saya
                        </a>
                    </div>
                </div>
               {/* foto kanan */}
                <div className="flex-1 flex justify-center">
                    <div className="w-72 h-72 md:w-90 md:h-90 rounded-2xl overflow-hidden border-4 border-orange-500">
                        <Image 
                            src="/profile.jpg" 
                            alt="Profile Picture" 
                            width={320}
                            height={320} 
                            className="w-full h-full object-cover"
                            priority
                        />
                    </div>
                </div>
            </div> 
            {/*scroll down arrow*/}
             <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce">
                ↓
            </div>
        </section>
    );
}
