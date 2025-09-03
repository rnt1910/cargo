import React from "react";

// Компонент главной секции
const HeroSection: React.FC = () => (
  <section className="bg-cover bg-center h-screen flex flex-col justify-center items-center text-center p-4">
    <div className="bg-white bg-opacity-10 p-8 rounded-2xl shadow-xl backdrop-blur-sm">
      <h1 className="text-5xl md:text-6xl font-extrabold text-teal-400 mb-4 drop-shadow-lg">
        Надежная доставка из Китая
      </h1>
      <p className="text-xl md:text-2xl text-gray-200 mb-8 max-w-2xl">
        Ваш надежный партнер в международной логистике. Мы доставляем грузы
        быстро, безопасно и выгодно.
      </p>
      <a
        href="#services"
        className="bg-teal-500 hover:bg-teal-600 transition duration-300 text-gray-900 font-bold py-3 px-8 rounded-full shadow-lg transform hover:scale-105"
      >
        Узнать больше
      </a>
    </div>
  </section>
);

export default HeroSection;
