import type { QuizContent } from "@/content/schemas";

export const DATA_ANALYTICS_BI_QUIZZES: QuizContent[] = [
  {
    id: "quiz-da-1",
    careerId: "data-analytics-bi",
    i18n: {
      en: {
        title: "Data Reporting Basics",
        description:
          "Test chart choice, SQL filtering, averages, readable charts, and clear reporting.",
      },
      ms: {
        title: "Asas Pelaporan Data",
        description:
          "Uji pemilihan carta, penapisan SQL, purata, carta mudah dibaca, dan pelaporan jelas.",
      },
    },
    questions: [
      {
        id: "quiz-da-1-q1",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question: "Which chart is usually best for monthly sales over a year?",
            options: [
              {
                label: "A",
                text: "A single number",
                explanation: "One number cannot show change over time.",
              },
              {
                label: "B",
                text: "A pie chart with 12 thin slices",
                explanation: "Thin slices are hard to compare.",
              },
              {
                label: "C",
                text: "A line chart",
                explanation: "Lines show trends over time clearly.",
              },
              { label: "D", text: "An empty table", explanation: "An empty table shows nothing." },
            ],
          },
          ms: {
            question: "Carta manakah biasanya terbaik untuk jualan bulanan sepanjang setahun?",
            options: [
              {
                label: "A",
                text: "Satu angka sahaja",
                explanation: "Satu angka tidak menunjukkan perubahan masa.",
              },
              {
                label: "B",
                text: "Carta pai dengan 12 hirisan nipis",
                explanation: "Hirisan nipis sukar dibandingkan.",
              },
              {
                label: "C",
                text: "Carta garis",
                explanation: "Garis menunjukkan aliran masa dengan jelas.",
              },
              {
                label: "D",
                text: "Jadual kosong",
                explanation: "Jadual kosong tidak menunjukkan apa-apa.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-da-1-q2",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "In SQL, which keyword filters rows?",
            options: [
              {
                label: "A",
                text: "WHERE",
                explanation: "WHERE keeps only rows that meet a condition.",
              },
              { label: "B", text: "PAINT", explanation: "PAINT is not a SQL filter." },
              { label: "C", text: "JUMP", explanation: "JUMP is not used for filtering." },
              { label: "D", text: "SING", explanation: "SING is not a SQL keyword." },
            ],
          },
          ms: {
            question: "Dalam SQL, kata kunci manakah menapis baris?",
            options: [
              {
                label: "A",
                text: "WHERE",
                explanation: "WHERE mengekalkan hanya baris yang memenuhi syarat.",
              },
              { label: "B", text: "PAINT", explanation: "PAINT bukan penapis SQL." },
              { label: "C", text: "JUMP", explanation: "JUMP tidak digunakan untuk menapis." },
              { label: "D", text: "SING", explanation: "SING bukan kata kunci SQL." },
            ],
          },
        },
      },
      {
        id: "quiz-da-1-q3",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Daily sales are 10, 20, and 30. What is the average?",
            options: [
              { label: "A", text: "10", explanation: "This is the lowest value." },
              { label: "B", text: "20", explanation: "(10 + 20 + 30) ÷ 3 = 20." },
              { label: "C", text: "30", explanation: "This is the highest value." },
              { label: "D", text: "60", explanation: "This is the total, not the average." },
            ],
          },
          ms: {
            question: "Jualan harian ialah 10, 20, dan 30. Berapakah puratanya?",
            options: [
              { label: "A", text: "10", explanation: "Ini nilai terendah." },
              { label: "B", text: "20", explanation: "(10 + 20 + 30) ÷ 3 = 20." },
              { label: "C", text: "30", explanation: "Ini nilai tertinggi." },
              { label: "D", text: "60", explanation: "Ini jumlah, bukan purata." },
            ],
          },
        },
      },
      {
        id: "quiz-da-1-q4",
        skillId: "accessibility",
        correctLabel: "D",
        i18n: {
          en: {
            question: "How can you make a chart readable for colour-blind viewers?",
            options: [
              {
                label: "A",
                text: "Use only red and green",
                explanation: "These two are often hard to tell apart.",
              },
              { label: "B", text: "Remove all labels", explanation: "Labels help everyone." },
              {
                label: "C",
                text: "Shrink the text",
                explanation: "Small text is harder to read.",
              },
              {
                label: "D",
                text: "Add clear labels and patterns, not colour alone",
                explanation: "Meaning stays clear without relying on colour.",
              },
            ],
          },
          ms: {
            question: "Bagaimanakah carta boleh dibaca oleh penonton buta warna?",
            options: [
              {
                label: "A",
                text: "Guna merah dan hijau sahaja",
                explanation: "Dua warna ini sering sukar dibezakan.",
              },
              {
                label: "B",
                text: "Buang semua label",
                explanation: "Label membantu semua orang.",
              },
              { label: "C", text: "Kecilkan tulisan", explanation: "Tulisan kecil sukar dibaca." },
              {
                label: "D",
                text: "Tambah label jelas dan corak, bukan warna sahaja",
                explanation: "Maksud kekal jelas tanpa bergantung pada warna.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-da-1-q5",
        skillId: "communication",
        correctLabel: "B",
        i18n: {
          en: {
            question: "A manager asks what your dashboard shows. What is the best answer?",
            options: [
              {
                label: "A",
                text: "Many numbers, good luck",
                explanation: "This gives no insight.",
              },
              {
                label: "B",
                text: "Orders fell last month, mostly on weekdays; let us check delivery times",
                explanation: "It states the finding and a next step.",
              },
              {
                label: "C",
                text: "Everything is perfect",
                explanation: "This ignores the evidence.",
              },
              {
                label: "D",
                text: "I only chose the colours",
                explanation: "Analysts must explain the meaning.",
              },
            ],
          },
          ms: {
            question:
              "Pengurus bertanya apa yang ditunjukkan papan pemuka anda. Apakah jawapan terbaik?",
            options: [
              {
                label: "A",
                text: "Banyak angka, semoga berjaya",
                explanation: "Ini tidak memberi pemahaman.",
              },
              {
                label: "B",
                text: "Tempahan merosot bulan lalu, kebanyakannya hari bekerja; mari semak masa penghantaran",
                explanation: "Ia menyatakan dapatan dan langkah seterusnya.",
              },
              { label: "C", text: "Semuanya sempurna", explanation: "Ini mengabaikan bukti." },
              {
                label: "D",
                text: "Saya hanya memilih warna",
                explanation: "Penganalisis mesti menerangkan maksudnya.",
              },
            ],
          },
        },
      },
    ],
  },
];
