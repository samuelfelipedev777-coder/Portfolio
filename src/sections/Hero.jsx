import { Canvas } from "@react-three/fiber"; 
import Herotext from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";
import { Astronaut } from "../components/Astronaut";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useState } from "react";

const Hero = () => {
    const [isDesktop, setIsDesktop] = useState(false);

    useEffect(() => {
        const handleResize = () => setIsDesktop(window.innerWidth > 768);
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section id="inicio" className="flex items-start justify-center md:items-start md:justify-start min-h-screen overflow-hidden c-space">
            <Herotext />
            <ParallaxBackground />
            <figure className="absolute inset-0" style={{width:"100vw", height:"100vh"}}>
                <Canvas camera={{ position: [0, 1, 3] }}>
                   <Astronaut scale={0.23} position={isDesktop ? [1.8, -0.5, 0] : [0, -1.5, 0]}/>
                   <OrbitControls enableZoom={false} enablePan={false} />
                </Canvas>
            </figure>
        </section>
    );
};

export default Hero;