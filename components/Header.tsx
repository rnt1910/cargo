import React from "react";

// Компонент шапки сайта
const Header: React.FC<{
  isMobileMenuOpen: boolean;
  setIsMobileMenuOpen: (isOpen: boolean) => void;
}> = ({ isMobileMenuOpen, setIsMobileMenuOpen }) => (
  <header className="bg-gray-800 bg-opacity-75 shadow-lg sticky top-0 z-50">
    <nav className="container mx-auto px-4 py-4 flex justify-between items-center">
      <a href="#" className="text-3xl font-bold text-teal-400">
        <span className="text-gray-200">Cargo</span>Express
      </a>
      <div className="hidden md:flex space-x-6">
        <a
          href="#services"
          className="text-gray-300 hover:text-teal-400 transition duration-300"
        >
          Услуги
        </a>
        <a
          href="#tracking"
          className="text-gray-300 hover:text-teal-400 transition duration-300"
        >
          Отслеживание
        </a>
        <a
          href="#contact"
          className="text-gray-300 hover:text-teal-400 transition duration-300"
        >
          Контакты
        </a>
      </div>
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="md:hidden text-gray-300 hover:text-teal-400 transition duration-300"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-8 h-8"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
          />
        </svg>
      </button>
    </nav>
    <div
      className={`md:hidden bg-gray-800 bg-opacity-90 py-2 ${
        isMobileMenuOpen ? "block" : "hidden"
      }`}
    >
      <div className="flex flex-col items-center space-y-2">
        <a
          href="#services"
          className="text-gray-300 hover:text-teal-400 transition duration-300 w-full text-center py-2"
        >
          Услуги
        </a>
        <a
          href="#tracking"
          className="text-gray-300 hover:text-teal-400 transition duration-300 w-full text-center py-2"
        >
          Отслеживание
        </a>
        <a
          href="#contact"
          className="text-gray-300 hover:text-teal-400 transition duration-300 w-full text-center py-2"
        >
          Контакты
        </a>
      </div>
    </div>
  </header>
);

export default Header;
