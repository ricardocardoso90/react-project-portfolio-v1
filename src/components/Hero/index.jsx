import "./styles.css";
import { MapPin } from "lucide-react";
const SantaClausHat = "/santa-claus-hat-3.svg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="avatar">
        <div className="avatar-portrait christmas">
          <img
            className="avatar-image"
            src="https://github.com/ricardocardoso90.png"
            alt="Imagem do perfil"
          />
          <img
            className="avatar-hat"
            src={SantaClausHat}
            alt=""
            aria-hidden="true"
          />
          <span className="avatar-sparkle avatar-sparkle-one" aria-hidden="true">✦</span>
          <span className="avatar-sparkle avatar-sparkle-two" aria-hidden="true">✦</span>

          <span className="avatar-title">
            Hello World!
          </span>
        </div>

        {/* <img
          className="avatar-image"
          src="https://github.com/ricardocardoso90.png"
          alt="Imagem do perfil"
        />
        <span className="avatar-title">
          Hello World!
          <img src={SantaClausHat} alt="Gorro do Papai Noel" height={25} width={40} />
        </span> */}
      </div>

      <div className="description">
        <span>{"</>"} DESENVOLVEDOR FRONT-END</span>
        <h1>
          {"< "}
          <span className="hero-title">Ricardo Cardoso</span>
          <span className="cursor">_</span>
          {" />"}
        </h1>
        <p>
          {/* Desenvolvedor Front-End focado em React, com experiência na criação de interfaces modernas,
          responsivas e integradas a APIs, sempre priorizando performance e experiência do usuário. */}

          {/* "Olá! Sou Ricardo Cardoso, desenvolvedor formado em ADS e focado em React.
          Unindo base técnica e paixão por games, crio interfaces modernas, funcionais e de alta performance para produtos digitais." */}

          {/* "Ricardo Cardoso | Desenvolvedor Front-End (ADS)
          Especialista em React e apaixonado por tecnologia. Construo interfaces modernas com foco em performance.
          Nas horas vagas, troco o código pelos games para recarregar a criatividade." */}

          {/* "Olá, sou formado em ADS e focado em React, crio interfaces modernas e integradas a APIs com foco em performance.
          Unindo minha base técnica à paixão por tecnologia e games, transformo desafios lógicos em experiências de usuário excepcionais." */}

          "Olá, sou formado em ADS e focado em React.
          Experiência na criação de interfaces modernas, performáticas e integradas a APIs, com atenção à usabilidade e experiência do usuário."
        </p>
        <span>
          <MapPin
            size={14}
            strokeWidth={1.5}
          />
          Goiânia, Goiás
        </span>
      </div>
    </section>
  );
};