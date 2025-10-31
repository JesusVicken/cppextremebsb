'use client'

import { Parallax } from 'react-scroll-parallax'
import { WhatsappLogo } from '@phosphor-icons/react'
import Image from 'next/image'

export default function Projects() {
    return (
        <section
            className="relative h-screen w-full overflow-hidden"
            data-aos="fade-up"
        >
            {/* 🎥 Vídeo de fundo com parallax */}
            <Parallax speed={-20} className="absolute inset-0">
                <video
                    src="/bg2.mp4"
                    autoPlay
                    muted
                    loop
                    playsInline
                    className="w-full h-full object-cover"
                />
            </Parallax>

            {/* 🖤 Overlay e conteúdo */}
            <div
                className="absolute inset-0 bg-black/50 flex flex-col items-center justify-center z-10 px-6 text-center"
                data-aos="fade-up"
                data-aos-delay="300"
            >
                {/* 🧭 Título */}
                <h2 className="text-white text-2xl sm:text-3xl md:text-5xl font-semibold tracking-tight leading-tight max-w-3xl drop-shadow-lg font-sans mb-10">
                    Entre no nosso grupo e fique por dentro da programação de passeios e
                    experiências do CPP Extreme BSB
                </h2>

                {/* 💬 Botão WhatsApp */}
                <div
                    className="mb-10 animate-bounce hover:animate-none transition-all duration-300"
                    data-aos="zoom-in"
                    data-aos-delay="600"
                >
                    <a
                        href="https://chat.whatsapp.com/KM0KWPFhgvH2ivlof8QndE"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="bg-[#25D366] text-white flex items-center justify-center gap-3 px-8 py-4 rounded-full shadow-lg hover:bg-[#128C7E] transition-colors duration-300 text-lg font-medium"
                        aria-label="Entrar no grupo do WhatsApp"
                    >
                        <WhatsappLogo weight="fill" className="w-7 h-7" />
                        <span>Entrar no grupo</span>
                    </a>
                </div>

                {/* 💎 Selo Wellhub - CORRIGIDO */}
                <div
                    className="flex flex-col items-center justify-center space-y-2"
                    data-aos="fade-up"
                    data-aos-delay="900"
                >
                    <p className="text-white/90 text-sm md:text-lg font-medium uppercase tracking-wider font-sans mb-2">
                        Agora aceitamos
                    </p>
                    <Image
                        src="/wellhub-logo.png"
                        alt="Wellhub Logo"
                        width={280}
                        height={90}
                        className="brightness-125 drop-shadow-md"
                        priority
                    />
                </div>
            </div>
        </section>
    )
}