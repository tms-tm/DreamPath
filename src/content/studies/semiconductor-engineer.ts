import type { StudyLessonContent } from "@/content/schemas";

export const SEMICONDUCTOR_ENGINEER_STUDIES: StudyLessonContent[] = [
  {
    id: "study-semi-1",
    careerId: "semiconductor-engineer",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "From Sand to Smart Chips",
        sections: [
          {
            heading: "1. What a Chip Is",
            body: [
              "A semiconductor chip packs millions or even billions of tiny switches, called transistors, onto a thin slice of silicon made from purified sand.",
              "Chips are made step by step in very clean rooms, then packaged and tested. Malaysia is an important location for chip assembly and testing.",
            ],
            keyTerms: [
              {
                term: "Semiconductor",
                definition:
                  "A material, such as silicon, whose ability to carry electricity can be controlled.",
              },
              {
                term: "Cleanroom",
                definition: "A room with filtered air where dust is kept extremely low.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Daripada Pasir kepada Cip Pintar",
        sections: [
          {
            heading: "1. Apakah Itu Cip",
            body: [
              "Cip semikonduktor memuatkan berjuta-juta atau berbilion-bilion suis kecil, dipanggil transistor, pada kepingan nipis silikon yang dihasilkan daripada pasir yang ditulenkan.",
              "Cip dibuat langkah demi langkah dalam bilik yang sangat bersih, kemudian dibungkus dan diuji. Malaysia ialah lokasi penting untuk pemasangan dan pengujian cip.",
            ],
            keyTerms: [
              {
                term: "Semikonduktor",
                definition:
                  "Bahan seperti silikon yang keupayaannya mengalirkan elektrik boleh dikawal.",
              },
              {
                term: "Bilik Bersih",
                definition:
                  "Bilik dengan udara ditapis dan habuk dikekalkan pada tahap sangat rendah.",
              },
            ],
          },
        ],
      },
    },
  },
];
