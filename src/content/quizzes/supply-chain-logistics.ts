import type { QuizContent } from "@/content/schemas";

export const SUPPLY_CHAIN_LOGISTICS_QUIZZES: QuizContent[] = [
  {
    id: "quiz-log-1",
    careerId: "supply-chain-logistics",
    i18n: {
      en: {
        title: "Supply Chain Basics",
        description: "Test inventory, lead time, delay handling, ERP systems, and stock rotation.",
      },
      ms: {
        title: "Asas Rantaian Bekalan",
        description:
          "Uji inventori, masa menunggu, pengurusan kelewatan, sistem ERP, dan pusingan stok.",
      },
    },
    questions: [
      {
        id: "quiz-log-1-q1",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "What does inventory mean?",
            options: [
              {
                label: "A",
                text: "A delivery driver",
                explanation: "A driver is part of transport.",
              },
              {
                label: "B",
                text: "Goods held in stock",
                explanation: "Inventory is what the business has available.",
              },
              { label: "C", text: "A shop sign", explanation: "A sign is not stock for sale." },
              { label: "D", text: "A phone charger rule", explanation: "This is unrelated." },
            ],
          },
          ms: {
            question: "Apakah maksud inventori?",
            options: [
              {
                label: "A",
                text: "Pemandu penghantaran",
                explanation: "Pemandu sebahagian daripada pengangkutan.",
              },
              {
                label: "B",
                text: "Barang yang disimpan sebagai stok",
                explanation: "Inventori ialah barang yang tersedia.",
              },
              {
                label: "C",
                text: "Papan tanda kedai",
                explanation: "Papan tanda bukan stok jualan.",
              },
              { label: "D", text: "Peraturan pengecas telefon", explanation: "Ini tiada kaitan." },
            ],
          },
        },
      },
      {
        id: "quiz-log-1-q2",
        skillId: "problem-solving",
        correctLabel: "D",
        i18n: {
          en: {
            question:
              "A shop sells 20 bottles a day and restocking takes 3 days. How many bottles are needed to last the wait?",
            options: [
              { label: "A", text: "3", explanation: "This is the number of days." },
              { label: "B", text: "20", explanation: "This covers one day only." },
              { label: "C", text: "23", explanation: "Adding the numbers does not give demand." },
              { label: "D", text: "60", explanation: "20 bottles × 3 days = 60." },
            ],
          },
          ms: {
            question:
              "Kedai menjual 20 botol sehari dan penambahan stok mengambil 3 hari. Berapa botol diperlukan sepanjang menunggu?",
            options: [
              { label: "A", text: "3", explanation: "Ini bilangan hari." },
              { label: "B", text: "20", explanation: "Ini cukup untuk sehari sahaja." },
              {
                label: "C",
                text: "23",
                explanation: "Menambah nombor tidak memberi jumlah permintaan.",
              },
              { label: "D", text: "60", explanation: "20 botol × 3 hari = 60." },
            ],
          },
        },
      },
      {
        id: "quiz-log-1-q3",
        skillId: "communication",
        correctLabel: "A",
        i18n: {
          en: {
            question: "Flooding will delay a lorry. What should the coordinator do?",
            options: [
              {
                label: "A",
                text: "Inform customers and arrange a safe alternative plan",
                explanation: "Early updates and a safe plan keep trust.",
              },
              {
                label: "B",
                text: "Say nothing",
                explanation: "Customers cannot plan without news.",
              },
              {
                label: "C",
                text: "Ask the driver to cross deep floodwater",
                explanation: "This puts the driver in danger.",
              },
              {
                label: "D",
                text: "Cancel every order without notice",
                explanation: "Unannounced cancellation harms customers.",
              },
            ],
          },
          ms: {
            question: "Banjir akan melewatkan sebuah lori. Apakah tindakan penyelaras?",
            options: [
              {
                label: "A",
                text: "Maklumkan pelanggan dan atur rancangan alternatif yang selamat",
                explanation: "Makluman awal dan rancangan selamat mengekalkan kepercayaan.",
              },
              {
                label: "B",
                text: "Berdiam diri",
                explanation: "Pelanggan tidak boleh merancang tanpa maklumat.",
              },
              {
                label: "C",
                text: "Minta pemandu meredah banjir yang dalam",
                explanation: "Ini membahayakan pemandu.",
              },
              {
                label: "D",
                text: "Batalkan semua tempahan tanpa notis",
                explanation: "Pembatalan tanpa notis merugikan pelanggan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-log-1-q4",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question: "What can an ERP system help with?",
            options: [
              { label: "A", text: "Cooking meals", explanation: "ERP is business software." },
              {
                label: "B",
                text: "Watering plants by hand",
                explanation: "It does not do manual chores.",
              },
              {
                label: "C",
                text: "Sharing order, stock, and purchasing records across teams",
                explanation: "One shared system keeps information consistent.",
              },
              {
                label: "D",
                text: "Painting lorries",
                explanation: "Software does not paint vehicles.",
              },
            ],
          },
          ms: {
            question: "Apakah yang boleh dibantu oleh sistem ERP?",
            options: [
              {
                label: "A",
                text: "Memasak makanan",
                explanation: "ERP ialah perisian perniagaan.",
              },
              {
                label: "B",
                text: "Menyiram pokok secara manual",
                explanation: "Ia tidak melakukan kerja manual.",
              },
              {
                label: "C",
                text: "Berkongsi rekod tempahan, stok, dan pembelian antara pasukan",
                explanation: "Satu sistem dikongsi memastikan maklumat konsisten.",
              },
              {
                label: "D",
                text: "Mengecat lori",
                explanation: "Perisian tidak mengecat kenderaan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-log-1-q5",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Why should older food stock leave the warehouse first?",
            options: [
              {
                label: "A",
                text: "To fill more shelves",
                explanation: "Shelf space is not the main reason.",
              },
              {
                label: "B",
                text: "To reduce spoilage and expired goods",
                explanation: "First expired, first out cuts waste.",
              },
              {
                label: "C",
                text: "To confuse staff",
                explanation: "Good rotation makes work clearer.",
              },
              {
                label: "D",
                text: "To raise prices secretly",
                explanation: "Rotation is unrelated to pricing.",
              },
            ],
          },
          ms: {
            question: "Mengapakah stok makanan lama perlu dikeluarkan dahulu?",
            options: [
              {
                label: "A",
                text: "Untuk memenuhkan lebih banyak rak",
                explanation: "Ruang rak bukan sebab utama.",
              },
              {
                label: "B",
                text: "Untuk mengurangkan kerosakan dan barang luput",
                explanation: "Yang luput dahulu, keluar dahulu mengurangkan pembaziran.",
              },
              {
                label: "C",
                text: "Untuk mengelirukan kakitangan",
                explanation: "Pusingan stok yang baik memudahkan kerja.",
              },
              {
                label: "D",
                text: "Untuk menaikkan harga secara senyap",
                explanation: "Pusingan stok tiada kaitan dengan harga.",
              },
            ],
          },
        },
      },
    ],
  },
];
