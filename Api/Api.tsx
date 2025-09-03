import { TrackingResponse, TrackingStatus } from "../types/index";

// export const fetchTrackingData = async (
//   trackingNumber: string
// ): Promise<TrackingResponse> => {
//   // Вставьте ключ API. Замените 'YOUR_API_KEY_HERE' на ваш реальный ключ.
//   const API_KEY = "YOUR_API_KEY_HERE";
//   const proxyUrl = "https://api.allorigins.win/raw?url=";
//   const apiUrl = `https://api.aftership.com/v4/trackings?tracking_number=${trackingNumber}`;

//   try {
//     const response = await fetch(proxyUrl + encodeURIComponent(apiUrl), {
//       headers: {
//         "aftership-api-key": API_KEY,
//       },
//     });

//     const data = await response.json();

//     if (!response.ok || data.meta.code !== 200) {
//       return {
//         success: false,
//         data: null,
//         message: data.meta.message || "Ошибка API",
//       };
//     }

//     const tracking = data.data.trackings[0];
//     if (!tracking) {
//       return {
//         success: false,
//         data: null,
//         message: "Посылка не найдена",
//       };
//     }

//     const lastCheckpoint =
//       tracking.checkpoints[tracking.checkpoints.length - 1];

//     const statusData: TrackingStatus = {
//       status: lastCheckpoint.tag,
//       details: lastCheckpoint.message,
//       location: lastCheckpoint.location || "Неизвестно",
//     };

//     return {
//       success: true,
//       data: statusData,
//       message: "Успешно",
//     };
//   } catch (error) {
//     console.error("Ошибка при запросе к API:", error);
//     return {
//       success: false,
//       data: null,
//       message: "Ошибка сети или сервиса.",
//     };
//   }
// };

export const fetchTrackingData = async (trackingNumber) => {
  // Заглушка для демонстрации работы интерфейса.
  // Вместо реального запроса к API, возвращаем фиксированный ответ.
  return new Promise((resolve) => {
    setTimeout(() => {
      if (trackingNumber === "12345") {
        resolve({
          success: true,
          data: {
            status: "Delivered",
            details: "The package has been delivered to the recipient.",
            location: "Москва, Россия",
          },
          message: "Успешно",
        });
      } else {
        resolve({
          success: false,
          data: null,
          message: "Посылка с таким номером не найдена.",
        });
      }
    }, 1000); // Имитация задержки в 1 секунду
  });
};
