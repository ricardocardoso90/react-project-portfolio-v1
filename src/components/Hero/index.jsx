import "./styles.css";
import { MapPin } from "lucide-react";
const SantaClausHat = "/santa-claus-hat-3.svg";
const SantaClausHat2 = "/santa-claus-hat-2.svg";

export default function Hero() {
  return (
    <section className="hero">
      <div className="avatar">
        <div className="avatar-portrait">
          <img
            className="avatar-image"
            src="https://github.com/ricardocardoso90.png"
            alt="Imagem do perfil"
          />
          <img
            className="avatar-hat"
            src={SantaClausHat2}
            alt="Gorro do Papai Noel"
            aria-hidden="true"
          />
          {/* <span className="avatar-sparkle avatar-sparkle-one" aria-hidden="true">✦</span>
          <span className="avatar-sparkle avatar-sparkle-two" aria-hidden="true">✦</span> */}

          <span className="avatar-title">
            Hello World!
            <img src={SantaClausHat} alt="Gorro do Papai Noel" height={25} width={40} />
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