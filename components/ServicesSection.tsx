import React from "react";

// Компонент секции "Услуги"
const ServicesSection: React.FC = () => (
  <section id="services" className="py-20 bg-gray-900">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-4xl font-bold mb-12 text-teal-400">Наши услуги</h2>
      <div className="grid md:grid-cols-3 gap-8">
        <div className="bg-gray-800 p-8 rounded-2xl shadow-lg transition duration-300 hover:bg-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-16 h-16 text-teal-400 mx-auto mb-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
            />
          </svg>
          <h3 className="text-2xl font-semibold mb-2 text-gray-200">
            Авиаперевозки
          </h3>
          <p className="text-gray-400">
            Быстрая доставка срочных грузов по воздуху. Идеально для ценных и
            небольших партий.
          </p>
        </div>
        <div className="bg-gray-800 p-8 rounded-2xl shadow-lg transition duration-300 hover:bg-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-16 h-16 text-teal-400 mx-auto mb-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M8.25 18.75a1.5 1.5 0 0 1 1.5-1.5h6a1.5 1.5 0 0 1 1.5 1.5m-9-9h.008v.008h-.008V9Zm.375 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm.375.75a.375.375 0 1 0 0-.75.375.375 0 0 0 0 .75Zm3-3a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM4.5 17.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM12 17.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM4.5 7.5a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0ZM6 10.5a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Zm-3 3a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM3 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12.75 6.75a.75.75 0 1 0-1.5 0 .75.75 0 0 0 1.5 0ZM21 12.75a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5ZM16.5 12a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 9a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 15a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z"
            />
          </svg>
          <h3 className="text-2xl font-semibold mb-2 text-gray-200">
            Морские перевозки
          </h3>
          <p className="text-gray-400">
            Самый экономичный способ доставки больших объемов грузов по всему
            миру.
          </p>
        </div>
        <div className="bg-gray-800 p-8 rounded-2xl shadow-lg transition duration-300 hover:bg-gray-700">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-16 h-16 text-teal-400 mx-auto mb-4"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M15.75 10.5l4.72-4.72a.75.75 0 0 1 1.28.53v11.38a.75.75 0 0 1-1.28.53l-4.72-4.72M4.5 18.75h9a2.25 2.25 0 0 0 2.25-2.25v-9a2.25 2.25 0 0 0-2.25-2.25h-9A2.25 2.25 0 0 0 2.25 7.5v9a2.25 2.25 0 0 0 2.25 2.25Z"
            />
          </svg>
          <h3 className="text-2xl font-semibold mb-2 text-gray-200">
            Мультимодальные перевозки
          </h3>
          <p className="text-gray-400">
            Комплексные решения, сочетающие несколько видов транспорта для
            максимальной эффективности.
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default ServicesSection;
