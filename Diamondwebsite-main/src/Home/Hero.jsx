import React, { useRef, useState, useEffect } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Environment, ContactShadows } from '@react-three/drei'
import { ArrowUpRight } from 'lucide-react'
import Diamond from '../Components/Diamond'
import WhatsAppIcon from '../Components/WhatsAppIcon'
import { WHATSAPP_URL } from '../data/contact'
import gsap from 'gsap'

function DiamondScene({ isMobile, isTablet }) {
    const diamondRef = useRef()

    // Responsive scale based on device
    const scale = isMobile ? 0.3 : isTablet ? 0.4 : 0.6

    useFrame((state, delta) => {
        if (!diamondRef.current) return

        // Slow rotation
        diamondRef.current.rotation.y += delta * 0.3
        
        // Position adjustments: Shift 1px right (+0.01) and 10px up (+0.10)
        const time = state.clock.getElapsedTime()
        diamondRef.current.position.x = (isMobile ? 0.8 : 0.5) - 0.55 - (isMobile ? 0.28 : 0)
        const baseY = (isMobile ? -0.1 : -0.2) + 0.11
        diamondRef.current.position.y = baseY + Math.sin(time * 0.5) * 0.05
        
        // Static Z position
        diamondRef.current.position.z = 0
    })

    return (
        <Diamond
            ref={diamondRef}
            scale={[scale, scale, scale]}
            position={[0, 0.5, 0]}
        />
    )
}


export default function KapuGemsHero() {
    const [isMobile, setIsMobile] = useState(false)
    const [isTablet, setIsTablet] = useState(false)

    useEffect(() => {
        const handleResize = () => {
            setIsMobile(window.innerWidth < 768)
            setIsTablet(window.innerWidth >= 768 && window.innerWidth < 1024)
        }
        handleResize()
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const cameraFov = isMobile ? 60 : isTablet ? 50 : 45

    return (
        <div className="relative w-full h-screen overflow-hidden">
            <Canvas camera={{ position: [0, 0, 5], fov: cameraFov }}>
                <ambientLight intensity={0.2} />
                <spotLight position={[0, 5, 2]} angle={0.5} penumbra={1} intensity={2} color="#ffaa55" />
                <pointLight position={[0, 0.5, 0]} intensity={1} color="#ff8800" />
                <pointLight position={[-2, -2, -2]} intensity={0.5} color="#ffffff" />

                <DiamondScene isMobile={isMobile} isTablet={isTablet} />
                <Environment preset="studio" />
            </Canvas>

            {/* Static HTML Overlay */}
            <div className="absolute inset-0 flex flex-col items-center pointer-events-none z-10 pt-8 sm:pt-10 2xl:pt-14 px-4 sm:px-6 text-center">
              {/* HERO TEXT: all three lines sit together above the diamond */}
              <div className="flex flex-col items-center gap-3 sm:gap-4">
                {/* left padding = the letter-spacing after the last letter, so each line sits centred */}
                <h2 className="pl-[0.08em] text-[clamp(1.5rem,7.5vw,1.875rem)] sm:text-4xl md:text-[2.75rem] xl:text-[3.25rem] 2xl:text-6xl leading-tight tracking-[0.08em] uppercase font-bold text-balance bg-gradient-to-r from-[#C9A27E] via-[#F7E7CE] to-[#C9A27E] bg-clip-text text-transparent drop-shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                  Manufacturers & Exporters
                </h2>
                <h1 className="pl-[0.05em] text-white text-2xl sm:text-4xl lg:text-5xl font-light leading-tight tracking-wider drop-shadow-lg text-balance">
                  Pure Brilliance Modern Origin
                </h1>
                <p className="rounded-full border border-[#E8CFA8]/70 bg-black/70 px-4 sm:px-6 py-2 pl-[calc(1rem+0.12em)] sm:pl-[calc(1.5rem+0.2em)] text-[#F7E7CE] text-[10px] min-[400px]:text-[11px] sm:text-sm md:text-base tracking-[0.12em] sm:tracking-[0.2em] uppercase font-semibold shadow-[0_0_24px_rgba(232,207,168,0.25)]">
                  Precision Lab-Grown Diamond Synthesis
                </p>
              </div>
            </div>                

            {/* Inquiry button, in this section only. The section is a full screen tall but starts below the navbar
                (5rem, 6rem from sm), so the offset puts the button in the corner of the screen when the page opens */}
            <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta absolute z-20 right-5 sm:right-8 bottom-[calc(100vh-100svh+6.25rem)] sm:bottom-[calc(100vh-100svh+8rem)] inline-flex items-center gap-2.5 rounded-full bg-[#B88A6A] px-5 py-3 sm:px-6 sm:py-3.5 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#111] shadow-[0_10px_30px_rgba(0,0,0,0.55)] transition-all duration-300 hover:-translate-y-1 hover:bg-[#C99D7B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
                <WhatsAppIcon className="w-5 h-5" />
                Inquiry
                <ArrowUpRight className="w-4 h-4 transition-transform duration-300 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5" />
            </a>

            {/* Background */}
            <div
                className="absolute inset-0 w-full h-full -z-10 bg-cover bg-center bg-no-repeat"
                style={{
                    backgroundImage: 'url("/images/ChatGPT Image Sep 26, 2026, 08_01_27 PM.png")'
                }}
            >
                <div className="absolute inset-0 bg-black/40" />
            </div>
        </div>
    )
}