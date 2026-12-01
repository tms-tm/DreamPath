import type { QuizContent } from "@/content/schemas";

export const GREEN_ENERGY_ENGINEER_QUIZZES: QuizContent[] = [
  {
    id: "quiz-green-1",
    careerId: "green-energy-engineer",
    i18n: {
      en: {
        title: "Clean Energy Basics",
        description: "Test solar panels, inverters, shading, ESG, and honest carbon reporting.",
      },
      ms: {
        title: "Asas Tenaga Bersih",
        description: "Uji panel solar, penyongsang, teduhan, ESG, dan pelaporan karbon yang jujur.",
      },
    },
    questions: [
      {
        id: "quiz-green-1-q1",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "What do solar PV panels turn into electricity?",
            options: [
              {
                label: "A",
                text: "Sunlight",
                explanation: "PV cells convert light directly into electricity.",
              },
              { label: "B", text: "Sound", explanation: "Solar panels do not use sound." },
              { label: "C", text: "Sand", explanation: "Sand is not the energy source." },
              { label: "D", text: "Smoke", explanation: "Smoke is not used." },
            ],
          },
          ms: {
            question: "Apakah yang ditukar oleh panel solar PV kepada elektrik?",
            options: [
              {
                label: "A",
                text: "Cahaya matahari",
                explanation: "Sel PV menukar cahaya terus kepada elektrik.",
              },
              { label: "B", text: "Bunyi", explanation: "Panel solar tidak menggunakan bunyi." },
              { label: "C", text: "Pasir", explanation: "Pasir bukan sumber tenaga." },
              { label: "D", text: "Asap", explanation: "Asap tidak digunakan." },
            ],
          },
        },
      },
      {
        id: "quiz-green-1-q2",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question: "What does an inverter do?",
            options: [
              {
                label: "A",
                text: "Washes the panels",
                explanation: "It is an electrical device.",
              },
              {
                label: "B",
                text: "Blocks sunlight",
                explanation: "Blocking light would reduce output.",
              },
              {
                label: "C",
                text: "Changes DC electricity into AC electricity",
                explanation: "Most building appliances use AC.",
              },
              { label: "D", text: "Stores rainwater", explanation: "That is a water tank." },
            ],
          },
          ms: {
            question: "Apakah fungsi penyongsang?",
            options: [
              { label: "A", text: "Mencuci panel", explanation: "Ia peranti elektrik." },
              {
                label: "B",
                text: "Menghalang cahaya matahari",
                explanation: "Menghalang cahaya mengurangkan hasil.",
              },
              {
                label: "C",
                text: "Menukar elektrik AT kepada AU",
                explanation: "Kebanyakan peralatan bangunan menggunakan AU.",
              },
              { label: "D", text: "Menyimpan air hujan", explanation: "Itu fungsi tangki air." },
            ],
          },
        },
      },
      {
        id: "quiz-green-1-q3",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Which roof problem most reduces solar output?",
            options: [
              { label: "A", text: "A blue gate", explanation: "Gate colour does not matter." },
              {
                label: "B",
                text: "Heavy shade from trees or buildings",
                explanation: "Shaded panels receive less light.",
              },
              { label: "C", text: "A quiet street", explanation: "Noise levels are unrelated." },
              {
                label: "D",
                text: "A new doorbell",
                explanation: "A doorbell has no effect on sunlight.",
              },
            ],
          },
          ms: {
            question: "Masalah bumbung manakah paling mengurangkan hasil solar?",
            options: [
              { label: "A", text: "Pagar biru", explanation: "Warna pagar tidak penting." },
              {
                label: "B",
                text: "Teduhan tebal daripada pokok atau bangunan",
                explanation: "Panel yang terlindung menerima kurang cahaya.",
              },
              { label: "C", text: "Jalan yang sunyi", explanation: "Tahap bunyi tiada kaitan." },
              {
                label: "D",
                text: "Loceng pintu baharu",
                explanation: "Loceng pintu tidak menjejaskan cahaya.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-green-1-q4",
        skillId: "communication",
        correctLabel: "D",
        i18n: {
          en: {
            question: "What does the E in ESG stand for?",
            options: [
              { label: "A", text: "Exam", explanation: "ESG is not about exams." },
              {
                label: "B",
                text: "Electric",
                explanation: "The word is broader than electricity.",
              },
              { label: "C", text: "Export", explanation: "Exports are not part of the name." },
              {
                label: "D",
                text: "Environmental",
                explanation: "ESG means Environmental, Social, and Governance.",
              },
            ],
          },
          ms: {
            question: "Apakah maksud E dalam ESG?",
            options: [
              {
                label: "A",
                text: "Examination (Peperiksaan)",
                explanation: "ESG bukan tentang peperiksaan.",
              },
              {
                label: "B",
                text: "Electric (Elektrik)",
                explanation: "Maksudnya lebih luas daripada elektrik.",
              },
              {
                label: "C",
                text: "Export (Eksport)",
                explanation: "Eksport bukan sebahagian nama itu.",
              },
              {
                label: "D",
                text: "Environmental (Alam Sekitar)",
                explanation: "ESG bermaksud Alam Sekitar, Sosial, dan Tadbir Urus.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-green-1-q5",
        skillId: "communication",
        correctLabel: "B",
        i18n: {
          en: {
            question: "A company wants to report its carbon emissions. What matters most?",
            options: [
              {
                label: "A",
                text: "Choosing the smallest number",
                explanation: "Picking figures misleads readers.",
              },
              {
                label: "B",
                text: "Measuring honestly and explaining how figures were calculated",
                explanation: "Transparent methods make reports trustworthy.",
              },
              {
                label: "C",
                text: "Hiding fuel use",
                explanation: "Missing sources make the report false.",
              },
              {
                label: "D",
                text: "Copying another company's report",
                explanation: "Each organisation has different data.",
              },
            ],
          },
          ms: {
            question:
              "Sebuah syarikat mahu melaporkan pelepasan karbon. Apakah yang paling penting?",
            options: [
              {
                label: "A",
                text: "Memilih angka paling kecil",
                explanation: "Memilih angka mengelirukan pembaca.",
              },
              {
                label: "B",
                text: "Mengukur dengan jujur dan menerangkan cara pengiraan",
                explanation: "Kaedah telus menjadikan laporan boleh dipercayai.",
              },
              {
                label: "C",
                text: "Menyembunyikan penggunaan bahan api",
                explanation: "Sumber yang ditinggalkan menjadikan laporan palsu.",
              },
              {
                label: "D",
                text: "Meniru laporan syarikat lain",
                explanation: "Setiap organisasi mempunyai data berbeza.",
              },
            ],
          },
        },
      },
    ],
  },
];
