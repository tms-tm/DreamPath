import type { StudyLessonContent } from "@/content/schemas";

export const GREEN_ENERGY_ENGINEER_STUDIES: StudyLessonContent[] = [
  {
    id: "study-green-1",
    careerId: "green-energy-engineer",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "Power From the Sun",
        sections: [
          {
            heading: "1. How Solar Panels Work",
            body: [
              "Solar photovoltaic (PV) panels turn sunlight into direct current (DC) electricity. An inverter changes it into the alternating current (AC) that buildings use.",
              "Designers check roof strength, direction, shading, and electricity use before choosing a system. Malaysia's sunny climate makes solar a practical option.",
            ],
            keyTerms: [
              {
                term: "Inverter",
                definition: "A device that changes DC electricity into AC electricity.",
              },
              {
                term: "Carbon Footprint",
                definition:
                  "The total greenhouse gas emissions caused by an activity, product, or organisation.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Kuasa Daripada Matahari",
        sections: [
          {
            heading: "1. Cara Panel Solar Berfungsi",
            body: [
              "Panel solar fotovolta (PV) menukar cahaya matahari kepada elektrik arus terus (AT). Penyongsang menukarkannya kepada arus ulang-alik (AU) yang digunakan oleh bangunan.",
              "Pereka menyemak kekuatan bumbung, arah, teduhan, dan penggunaan elektrik sebelum memilih sistem. Iklim Malaysia yang banyak cahaya matahari menjadikan solar pilihan praktikal.",
            ],
            keyTerms: [
              {
                term: "Penyongsang",
                definition: "Peranti yang menukar elektrik arus terus kepada arus ulang-alik.",
              },
              {
                term: "Jejak Karbon",
                definition:
                  "Jumlah pelepasan gas rumah hijau akibat sesuatu aktiviti, produk, atau organisasi.",
              },
            ],
          },
        ],
      },
    },
  },
];
