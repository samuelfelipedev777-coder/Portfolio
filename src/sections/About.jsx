import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/Globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";

const About = () => {
    const grid2Container = useRef();
  return (
    <section id="sobre" className="c-space section-spacing">
      <h2 className="text-heading">Sobre Mim</h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
      { /* Grid 1 */ }
      <div className="flex items-end grid-default-color grid-1">
        <img src="assets/coding-pov.png"
        className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]" />
        <div className="z-10">
            <p className="headtext">Oi eu sou Samuel Felipe</p>
            <p className="subtext">Nos últimos 2 anos, aperfeiçoei minhas habilidades em desenvolvimento front-end e back-end, criando aplicações web e softwares dinâmicos que não apenas funcionam, mas encantam usuários e impulsionam resultados.</p>
        </div>
        <div className="absolute inset-x-0 pointer-events-none-bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo"></div>
      </div>
      { /* Grid 2 */ }
      <div className="grid-default-color grid-2">
        <div ref={grid2Container} className="flex items-center justify-center w-full h-full">
            <p className="flex items-end text-5xl -500text-grey">PROGRAMAR É CRIAR</p>
            <Card style={{rotate: "75deg", top: "30%", left: "20%" }} text="ESTRATÉGIA"
            containerRef={grid2Container}
            />
            <Card style={{rotate: "-30deg", top: "60%", left: "45%" }} text="precisão"
            containerRef={grid2Container}
            />
            <Card style={{rotate: "90deg", bottom: "30%", left: "70%" }} text="CRIATIVIDADE"
            containerRef={grid2Container}
            />
            <Card style={{rotate: "-45deg", top: "55%", left: "0%" }} text="design"
            containerRef={grid2Container}
            />
            <Card style={{rotate: "20deg", top: "10%", left: "38%" }} text="COMPROMISSO" 
            containerRef={grid2Container}
            />
            <Card style={{rotate: "30deg", top: "70%", left: "70%" }} image="assets/logos/csharp-pink.png"
            containerRef={grid2Container}
            />
            <Card style={{rotate: "-45deg", top: "70%", left: "25%" }} image="assets/logos/dotnet-pink.png"
            containerRef={grid2Container}
            />
            <Card style={{rotate: "-45deg", top: "5%", left: "10%" }} image="assets/logos/blazor-pink.png"
            containerRef={grid2Container}
            />
        </div>
      </div>
      { /* Grid 3 */ }
      <div className="grid-black-color grid-3">
        <div className="z-10 w-[50%]">
          <p className="headtext">Fuso horário</p>
          <p className="subtext">Localizado no Brasil, disponível para projetos remotos em qualquer fuso horário</p>
        </div>
        <figure className="absolute left-[40%] top-[30%] md:left-[55%] md:top-[40%]">
          <Globe />
        </figure>
      </div>
      { /* Grid 4 */ }
      <div className="grid-special-color grid-4">
        <div className="flex flex-col items-center justify-center gap-4 size-full">
          <p className="text-center headtext">Que tal construirmos algo incrível juntos?</p>
          < CopyEmailButton />
        </div>
      </div>
      { /* Grid 5 */ }
      <div className="grid-default-color grid-5">
        <div className="z-10 w-[50%]">
          <p className="headtext">Minha Expertise</p>
          <p className="subtext">Combino as melhores ferramentas, frameworks e linguagens 
            para criar aplicações resilientes e eficientes.
          </p>
        </div>
        <div className="absolute inset-y-40 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
          <Frameworks />
        </div>
      </div>
      </div>
    </section>
  );
};

export default About;
