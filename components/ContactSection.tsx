import React from "react";

// Компонент секции "Контакты"
const ContactSection: React.FC = () => (
  <section id="contact" className="py-20 bg-gray-900 border-t border-gray-700">
    <div className="container mx-auto px-4 text-center">
      <h2 className="text-4xl font-bold mb-4 text-teal-400">
        Свяжитесь с нами
      </h2>
      <p className="text-xl text-gray-400 mb-8 max-w-3xl mx-auto">
        Готовы начать? Свяжитесь с нашей командой, чтобы обсудить ваши
        логистические потребности и получить индивидуальное предложение.
      </p>
      <a
        href="mailto:info@cargoexpress.com"
        className="bg-gray-700 hover:bg-gray-600 transition duration-300 text-gray-200 font-bold py-4 px-8 rounded-full shadow-lg"
      >
        Написать на почту
      </a>
    </div>
  </section>
);

export default ContactSection;
