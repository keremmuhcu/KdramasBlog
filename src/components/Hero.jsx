import hero from "../assets/kdramalar-nedir-turleri-kliseleri-ve-daha-fazlasi-cover.png";
import Image from "./Image";
const Hero = () => {
  return (
    <div className="relative cursor-pointer group rounded-xl h-64 sm:h-96 shadow-lg hover:shadow-2xl overflow-hidden">
      <img
        src={hero}
        alt="hero-cover-image"
        className="object-fill md:object-cover w-full h-full rounded-xl transition-transform duration-300 group-hover:scale-105" // object-cover daha iyi olabilir, scale eklendi
      />
      {/* <Image className={"object-fill md:object-cover w-full h-full rounded-xl transition-transform duration-300 group-hover:scale-105"} src="hero.png"/> */}
      <div className="hidden lg:block absolute inset-0 bg-black opacity-0 group-hover:opacity-60 transition-opacity duration-300 rounded-xl z-10"></div>

      <h1
        className="absolute left-0 bottom-0 p-4 text-xs lg:text-2xl font-bold text-white bg-darky/85 rounded-br-xl rounded-tl-xl z-10" // bg-darky/70 ile yarı saydam arka plan
      >
        K-Dramalar Nedir? Türleri, Klişeleri ve Daha Fazlası...
      </h1>
    </div>
  );
};

export default Hero;
