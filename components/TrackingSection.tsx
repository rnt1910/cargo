import React, { useState } from "react";
import { fetchTrackingData } from "../Api/Api";
import { TrackingResponse } from "../types/index";

// Компонент секции "Отслеживание"
const TrackingSection: React.FC = () => {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [trackingResult, setTrackingResult] = useState<TrackingResponse | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);

  const handleTrack = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    // Проверка на пустой номер отслеживания
    if (!trackingNumber.trim()) {
      setTrackingResult({
        success: false,
        data: null,
        message: "Пожалуйста, введите номер для отслеживания.",
      });
      return;
    }

    setIsLoading(true);
    setTrackingResult(null);

    const result = await fetchTrackingData(trackingNumber);
    setTrackingResult(result);
    setIsLoading(false);
  };

  return (
    <section
      id="tracking"
      className="py-20 bg-gray-900 border-t border-gray-700"
    >
      <div className="container mx-auto px-4">
        <div className="bg-gray-800 p-8 md:p-12 rounded-2xl shadow-lg max-w-2xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-6 text-teal-400">
            Отследить посылку
          </h2>
          <p className="text-center text-gray-400 mb-8">
            Введите номер для отслеживания, чтобы узнать текущий статус вашего
            груза.
          </p>
          <form
            onSubmit={handleTrack}
            className="flex flex-col md:flex-row gap-4 mb-6"
          >
            <input
              type="text"
              placeholder="Введите номер для отслеживания"
              value={trackingNumber}
              onChange={(e) => setTrackingNumber(e.target.value)}
              className="flex-grow p-4 bg-gray-700 text-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500 placeholder-gray-500"
            />
            <button
              type="submit"
              disabled={isLoading}
              className="bg-teal-500 hover:bg-teal-600 transition duration-300 text-gray-900 font-bold py-4 px-8 rounded-xl shadow-md disabled:bg-gray-500 disabled:cursor-not-allowed"
            >
              {isLoading ? "Отслеживание..." : "Отследить"}
            </button>
          </form>
          {trackingResult && (
            <div className="mt-8 text-center bg-gray-700 p-6 rounded-xl shadow-inner">
              {isLoading ? (
                <div className="flex items-center justify-center space-x-2 text-teal-400">
                  <svg
                    className="animate-spin h-6 w-6"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  <span className="text-lg text-gray-200">Загрузка...</span>
                </div>
              ) : !trackingResult.success ? (
                <p className="text-red-400 text-lg">{trackingResult.message}</p>
              ) : (
                <div className="space-y-4">
                  <p className="text-lg font-bold text-teal-400">
                    Статус: {trackingResult.data?.status}
                  </p>
                  <p className="text-gray-300">
                    Детали: {trackingResult.data?.details}
                  </p>
                  <p className="text-gray-300">
                    Местоположение: {trackingResult.data?.location}
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default TrackingSection;
