import type { QuizContent } from "@/content/schemas";

export const SEMICONDUCTOR_ENGINEER_QUIZZES: QuizContent[] = [
  {
    id: "quiz-semi-1",
    careerId: "semiconductor-engineer",
    i18n: {
      en: {
        title: "Chips & Circuits Basics",
        description: "Test silicon, transistors, cleanrooms, circuit checks, and reporting faults.",
      },
      ms: {
        title: "Asas Cip & Litar",
        description:
          "Uji silikon, transistor, bilik bersih, semakan litar, dan pelaporan kerosakan.",
      },
    },
    questions: [
      {
        id: "quiz-semi-1-q1",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "Which material is most commonly used to make computer chips?",
            options: [
              {
                label: "A",
                text: "Silicon",
                explanation: "Silicon is the main semiconductor used in chips.",
              },
              { label: "B", text: "Wood", explanation: "Wood cannot work as a chip material." },
              { label: "C", text: "Rubber", explanation: "Rubber is mainly an insulator." },
              {
                label: "D",
                text: "Paper",
                explanation: "Paper cannot form transistors for computer chips.",
              },
            ],
          },
          ms: {
            question: "Bahan manakah paling lazim digunakan untuk membuat cip komputer?",
            options: [
              {
                label: "A",
                text: "Silikon",
                explanation: "Silikon ialah semikonduktor utama dalam cip.",
              },
              { label: "B", text: "Kayu", explanation: "Kayu tidak sesuai sebagai bahan cip." },
              { label: "C", text: "Getah", explanation: "Getah ialah penebat." },
              {
                label: "D",
                text: "Kertas",
                explanation: "Kertas tidak boleh membentuk transistor cip komputer.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-semi-1-q2",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question: "What does a transistor do?",
            options: [
              { label: "A", text: "Prints text", explanation: "Printers do that." },
              {
                label: "B",
                text: "Stores water",
                explanation: "Transistors handle electricity, not water.",
              },
              {
                label: "C",
                text: "Acts as a tiny electronic switch or amplifier",
                explanation: "Switching on and off lets chips compute.",
              },
              { label: "D", text: "Cools the room", explanation: "Air conditioners cool rooms." },
            ],
          },
          ms: {
            question: "Apakah fungsi transistor?",
            options: [
              { label: "A", text: "Mencetak teks", explanation: "Itu fungsi pencetak." },
              {
                label: "B",
                text: "Menyimpan air",
                explanation: "Transistor mengawal elektrik, bukan air.",
              },
              {
                label: "C",
                text: "Bertindak sebagai suis atau penguat elektronik kecil",
                explanation: "Tindakan buka dan tutup membolehkan cip mengira.",
              },
              {
                label: "D",
                text: "Menyejukkan bilik",
                explanation: "Penghawa dingin menyejukkan bilik.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-semi-1-q3",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Why do chip workers wear cleanroom suits?",
            options: [
              {
                label: "A",
                text: "To look the same in photos",
                explanation: "The suit is for cleanliness.",
              },
              {
                label: "B",
                text: "To stop dust and skin particles damaging chips",
                explanation: "A tiny particle can ruin a circuit.",
              },
              {
                label: "C",
                text: "To stay warm outdoors",
                explanation: "Cleanroom suits are for indoor production.",
              },
              {
                label: "D",
                text: "To carry more tools",
                explanation: "Carrying tools is not the purpose.",
              },
            ],
          },
          ms: {
            question: "Mengapakah pekerja cip memakai pakaian bilik bersih?",
            options: [
              {
                label: "A",
                text: "Untuk kelihatan seragam dalam gambar",
                explanation: "Pakaian itu untuk kebersihan.",
              },
              {
                label: "B",
                text: "Untuk menghalang habuk dan zarah kulit merosakkan cip",
                explanation: "Zarah kecil boleh merosakkan litar.",
              },
              {
                label: "C",
                text: "Untuk kekal panas di luar",
                explanation: "Pakaian bilik bersih untuk pengeluaran dalaman.",
              },
              {
                label: "D",
                text: "Untuk membawa lebih banyak alat",
                explanation: "Membawa alat bukan tujuannya.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-semi-1-q4",
        skillId: "problem-solving",
        correctLabel: "D",
        i18n: {
          en: {
            question: "A circuit does not light up. What is a good first check?",
            options: [
              {
                label: "A",
                text: "Throw it away",
                explanation: "The fault may be simple to fix.",
              },
              {
                label: "B",
                text: "Add water",
                explanation: "Water and electricity are dangerous together.",
              },
              {
                label: "C",
                text: "Replace every part at once",
                explanation: "That hides the cause and wastes parts.",
              },
              {
                label: "D",
                text: "Check the power supply and connections one step at a time",
                explanation: "Step-by-step checks find the fault reliably.",
              },
            ],
          },
          ms: {
            question: "Litar tidak menyala. Apakah semakan pertama yang baik?",
            options: [
              {
                label: "A",
                text: "Buang litar itu",
                explanation: "Kerosakan mungkin mudah dibaiki.",
              },
              {
                label: "B",
                text: "Tambah air",
                explanation: "Air dan elektrik berbahaya jika bercampur.",
              },
              {
                label: "C",
                text: "Tukar semua bahagian serentak",
                explanation: "Itu mengaburkan punca dan membazir.",
              },
              {
                label: "D",
                text: "Semak bekalan kuasa dan sambungan satu demi satu",
                explanation: "Semakan berperingkat mengesan kerosakan dengan berkesan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-semi-1-q5",
        skillId: "communication",
        correctLabel: "B",
        i18n: {
          en: {
            question:
              "A machine starts producing more faulty chips than usual. What should you do?",
            options: [
              {
                label: "A",
                text: "Hide the faulty chips",
                explanation: "Hiding faults lets the problem grow.",
              },
              {
                label: "B",
                text: "Record the data and tell the process engineer promptly",
                explanation: "Early reporting with data speeds up the fix.",
              },
              {
                label: "C",
                text: "Keep running and say nothing",
                explanation: "More faulty chips would be made.",
              },
              {
                label: "D",
                text: "Change random settings",
                explanation: "Random changes can make it worse.",
              },
            ],
          },
          ms: {
            question:
              "Sebuah mesin mula menghasilkan lebih banyak cip rosak. Apakah tindakan anda?",
            options: [
              {
                label: "A",
                text: "Sembunyikan cip rosak",
                explanation: "Menyembunyikan kerosakan membesarkan masalah.",
              },
              {
                label: "B",
                text: "Rekod data dan segera maklumkan jurutera proses",
                explanation: "Laporan awal berserta data mempercepat pembaikan.",
              },
              {
                label: "C",
                text: "Teruskan operasi dan diam",
                explanation: "Lebih banyak cip rosak akan terhasil.",
              },
              {
                label: "D",
                text: "Ubah tetapan secara rawak",
                explanation: "Perubahan rawak boleh memburukkan keadaan.",
              },
            ],
          },
        },
      },
    ],
  },
];
