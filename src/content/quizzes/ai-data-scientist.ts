import type { QuizContent } from "@/content/schemas";

export const AI_DATA_SCIENTIST_QUIZZES: QuizContent[] = [
  {
    id: "quiz-ai-1",
    careerId: "ai-data-scientist",
    i18n: {
      en: {
        title: "Data & Machine Learning Basics",
        description: "Test training data, Python, model testing, cause and effect, and SQL.",
      },
      ms: {
        title: "Asas Data & Pembelajaran Mesin",
        description: "Uji data latihan, Python, pengujian model, sebab dan akibat, serta SQL.",
      },
    },
    questions: [
      {
        id: "quiz-ai-1-q1",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "What does a machine learning model learn from?",
            options: [
              {
                label: "A",
                text: "Random guessing",
                explanation: "Random guesses carry no pattern to learn.",
              },
              {
                label: "B",
                text: "Examples in training data",
                explanation: "Models learn patterns from many examples.",
              },
              {
                label: "C",
                text: "The colour of the computer",
                explanation: "Hardware colour has nothing to do with learning.",
              },
              {
                label: "D",
                text: "Only the programmer's opinion",
                explanation: "Learning relies on data, not one person's opinion.",
              },
            ],
          },
          ms: {
            question: "Daripada apakah model pembelajaran mesin belajar?",
            options: [
              {
                label: "A",
                text: "Tekaan rawak",
                explanation: "Tekaan rawak tidak mempunyai corak untuk dipelajari.",
              },
              {
                label: "B",
                text: "Contoh dalam data latihan",
                explanation: "Model mempelajari corak daripada banyak contoh.",
              },
              {
                label: "C",
                text: "Warna komputer",
                explanation: "Warna perkakasan tiada kaitan dengan pembelajaran.",
              },
              {
                label: "D",
                text: "Pendapat pengaturcara sahaja",
                explanation: "Pembelajaran bergantung pada data, bukan pendapat seorang individu.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-ai-1-q2",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question: "Which programming language is widely used in AI and data science?",
            options: [
              {
                label: "A",
                text: "HTML",
                explanation: "HTML structures web pages and is not used to train models.",
              },
              { label: "B", text: "CSS", explanation: "CSS styles web pages." },
              {
                label: "C",
                text: "Python",
                explanation: "Python has popular libraries for data and machine learning.",
              },
              {
                label: "D",
                text: "Morse code",
                explanation: "Morse code sends messages, not programs.",
              },
            ],
          },
          ms: {
            question: "Bahasa pengaturcaraan manakah banyak digunakan dalam AI dan sains data?",
            options: [
              {
                label: "A",
                text: "HTML",
                explanation:
                  "HTML membina struktur laman web dan tidak digunakan untuk melatih model.",
              },
              { label: "B", text: "CSS", explanation: "CSS menggayakan laman web." },
              {
                label: "C",
                text: "Python",
                explanation: "Python mempunyai pustaka popular untuk data dan pembelajaran mesin.",
              },
              {
                label: "D",
                text: "Kod Morse",
                explanation: "Kod Morse menghantar mesej, bukan atur cara.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-ai-1-q3",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "Why test a model on data it has never seen?",
            options: [
              {
                label: "A",
                text: "To check it works on new cases, not just memorised ones",
                explanation: "Unseen data shows whether the model really learned the pattern.",
              },
              {
                label: "B",
                text: "To make the file smaller",
                explanation: "Testing does not shrink files.",
              },
              {
                label: "C",
                text: "To delete the training data",
                explanation: "Testing does not delete data.",
              },
              {
                label: "D",
                text: "To change the screen colour",
                explanation: "Screen colour is unrelated.",
              },
            ],
          },
          ms: {
            question: "Mengapakah model diuji dengan data yang belum pernah dilihat?",
            options: [
              {
                label: "A",
                text: "Untuk menyemak ia berfungsi pada kes baharu, bukan sekadar yang dihafal",
                explanation:
                  "Data baharu menunjukkan sama ada model benar-benar mempelajari corak.",
              },
              {
                label: "B",
                text: "Untuk mengecilkan fail",
                explanation: "Pengujian tidak mengecilkan fail.",
              },
              {
                label: "C",
                text: "Untuk memadam data latihan",
                explanation: "Pengujian tidak memadam data.",
              },
              {
                label: "D",
                text: "Untuk menukar warna skrin",
                explanation: "Warna skrin tiada kaitan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-ai-1-q4",
        skillId: "communication",
        correctLabel: "D",
        i18n: {
          en: {
            question: "Ice cream sales and sunburn cases rise together. What should you say?",
            options: [
              {
                label: "A",
                text: "Ice cream causes sunburn",
                explanation: "Moving together does not prove one causes the other.",
              },
              {
                label: "B",
                text: "Sunburn causes ice cream sales",
                explanation: "There is no evidence for this direction either.",
              },
              {
                label: "C",
                text: "The data must be fake",
                explanation: "A real pattern can have another explanation.",
              },
              {
                label: "D",
                text: "Hot weather may drive both; this alone does not prove cause",
                explanation: "Correct: a shared factor can explain the link.",
              },
            ],
          },
          ms: {
            question:
              "Jualan aiskrim dan kes selaran matahari meningkat serentak. Apakah yang patut anda katakan?",
            options: [
              {
                label: "A",
                text: "Aiskrim menyebabkan selaran matahari",
                explanation: "Bergerak serentak tidak membuktikan satu menyebabkan yang lain.",
              },
              {
                label: "B",
                text: "Selaran matahari menyebabkan jualan aiskrim",
                explanation: "Tiada bukti untuk arah ini juga.",
              },
              {
                label: "C",
                text: "Data itu pasti palsu",
                explanation: "Corak yang benar boleh mempunyai penjelasan lain.",
              },
              {
                label: "D",
                text: "Cuaca panas mungkin mendorong kedua-duanya; ini sahaja tidak membuktikan sebab",
                explanation: "Betul: faktor yang dikongsi boleh menjelaskan hubungan itu.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-ai-1-q5",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "What does SQL help you do?",
            options: [
              { label: "A", text: "Draw cartoons", explanation: "SQL is not a drawing tool." },
              {
                label: "B",
                text: "Retrieve and filter data from a database",
                explanation: "SQL queries select exactly the rows you need.",
              },
              {
                label: "C",
                text: "Charge a phone",
                explanation: "SQL is software language, not a charger.",
              },
              { label: "D", text: "Print money", explanation: "That is not what SQL does." },
            ],
          },
          ms: {
            question: "Apakah kegunaan SQL?",
            options: [
              { label: "A", text: "Melukis kartun", explanation: "SQL bukan alat melukis." },
              {
                label: "B",
                text: "Mendapatkan dan menapis data daripada pangkalan data",
                explanation: "Pertanyaan SQL memilih baris data yang anda perlukan.",
              },
              {
                label: "C",
                text: "Mengecas telefon",
                explanation: "SQL ialah bahasa perisian, bukan pengecas.",
              },
              { label: "D", text: "Mencetak wang", explanation: "Itu bukan fungsi SQL." },
            ],
          },
        },
      },
    ],
  },
  {
    id: "quiz-ai-2",
    careerId: "ai-data-scientist",
    i18n: {
      en: {
        title: "Statistics & Responsible AI",
        description:
          "Practise averages, fairness, explaining accuracy, privacy, and data cleaning.",
      },
      ms: {
        title: "Statistik & AI Bertanggungjawab",
        description: "Latih purata, keadilan, penerangan ketepatan, privasi, dan pembersihan data.",
      },
    },
    questions: [
      {
        id: "quiz-ai-2-q1",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question: "Three test scores are 60, 70, and 80. What is the mean?",
            options: [
              { label: "A", text: "60", explanation: "This is the lowest score." },
              { label: "B", text: "80", explanation: "This is the highest score." },
              { label: "C", text: "70", explanation: "(60 + 70 + 80) ÷ 3 = 70." },
              { label: "D", text: "210", explanation: "This is the total before dividing by 3." },
            ],
          },
          ms: {
            question: "Tiga markah ujian ialah 60, 70, dan 80. Berapakah minnya?",
            options: [
              { label: "A", text: "60", explanation: "Ini markah terendah." },
              { label: "B", text: "80", explanation: "Ini markah tertinggi." },
              { label: "C", text: "70", explanation: "(60 + 70 + 80) ÷ 3 = 70." },
              { label: "D", text: "210", explanation: "Ini jumlah sebelum dibahagi dengan 3." },
            ],
          },
        },
      },
      {
        id: "quiz-ai-2-q2",
        skillId: "accessibility",
        correctLabel: "A",
        i18n: {
          en: {
            question:
              "A voice app often fails for students with different accents. What is the best fix?",
            options: [
              {
                label: "A",
                text: "Collect more varied voice samples and test with those students",
                explanation: "Varied data and testing help the app work for everyone.",
              },
              {
                label: "B",
                text: "Tell users to change their accent",
                explanation: "The system should adapt to people.",
              },
              {
                label: "C",
                text: "Remove the microphone",
                explanation: "That removes the feature instead of fixing it.",
              },
              {
                label: "D",
                text: "Hide the error message",
                explanation: "Hiding errors leaves the problem in place.",
              },
            ],
          },
          ms: {
            question:
              "Aplikasi suara kerap gagal bagi pelajar dengan loghat berbeza. Apakah penyelesaian terbaik?",
            options: [
              {
                label: "A",
                text: "Kumpul sampel suara yang lebih pelbagai dan uji bersama pelajar tersebut",
                explanation: "Data pelbagai dan pengujian membantu aplikasi berfungsi untuk semua.",
              },
              {
                label: "B",
                text: "Suruh pengguna menukar loghat",
                explanation: "Sistem yang patut menyesuaikan diri dengan pengguna.",
              },
              {
                label: "C",
                text: "Buang mikrofon",
                explanation: "Itu membuang ciri, bukan membaikinya.",
              },
              {
                label: "D",
                text: "Sembunyikan mesej ralat",
                explanation: "Menyembunyikan ralat tidak menyelesaikan masalah.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-ai-2-q3",
        skillId: "communication",
        correctLabel: "B",
        i18n: {
          en: {
            question: "An AI tool was 80% accurate in testing. How should you explain this?",
            options: [
              {
                label: "A",
                text: "It is always right",
                explanation: "80% means some predictions are wrong.",
              },
              {
                label: "B",
                text: "About 8 in 10 test predictions were right, so check important results",
                explanation: "This is honest and tells people to stay careful.",
              },
              {
                label: "C",
                text: "It never works",
                explanation: "It was right most of the time in testing.",
              },
              {
                label: "D",
                text: "80 people made it",
                explanation: "Accuracy is not a head count.",
              },
            ],
          },
          ms: {
            question:
              "Alat AI mencapai ketepatan 80% semasa ujian. Bagaimanakah anda menerangkannya?",
            options: [
              {
                label: "A",
                text: "Ia sentiasa betul",
                explanation: "80% bermakna ada ramalan yang salah.",
              },
              {
                label: "B",
                text: "Kira-kira 8 daripada 10 ramalan ujian betul, jadi semak keputusan penting",
                explanation: "Ini jujur dan mengingatkan orang supaya berhati-hati.",
              },
              {
                label: "C",
                text: "Ia tidak pernah berfungsi",
                explanation: "Ia betul pada kebanyakan masa semasa ujian.",
              },
              {
                label: "D",
                text: "80 orang membinanya",
                explanation: "Ketepatan bukan bilangan orang.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-ai-2-q4",
        skillId: "accessibility",
        correctLabel: "D",
        i18n: {
          en: {
            question: "Which action protects privacy when using student data?",
            options: [
              {
                label: "A",
                text: "Post names and marks online",
                explanation: "This exposes personal information.",
              },
              {
                label: "B",
                text: "Share the file in a public chat",
                explanation: "Public sharing breaks privacy.",
              },
              {
                label: "C",
                text: "Keep every personal detail forever",
                explanation: "Keeping more than needed adds risk.",
              },
              {
                label: "D",
                text: "Collect only what you need and remove names",
                explanation: "Less personal data means less risk.",
              },
            ],
          },
          ms: {
            question: "Tindakan manakah melindungi privasi apabila menggunakan data pelajar?",
            options: [
              {
                label: "A",
                text: "Siarkan nama dan markah dalam talian",
                explanation: "Ini mendedahkan maklumat peribadi.",
              },
              {
                label: "B",
                text: "Kongsi fail dalam sembang awam",
                explanation: "Perkongsian awam melanggar privasi.",
              },
              {
                label: "C",
                text: "Simpan semua butiran peribadi selama-lamanya",
                explanation: "Menyimpan lebih daripada yang perlu menambah risiko.",
              },
              {
                label: "D",
                text: "Kumpul hanya yang perlu dan buang nama",
                explanation: "Kurang data peribadi bermakna kurang risiko.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-ai-2-q5",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "The same student appears twice in a dataset. What should you do first?",
            options: [
              {
                label: "A",
                text: "Check the entries and remove the duplicate",
                explanation: "Cleaning duplicates keeps counts accurate.",
              },
              { label: "B", text: "Ignore it", explanation: "Duplicates can distort results." },
              { label: "C", text: "Add a third copy", explanation: "That makes the error worse." },
              {
                label: "D",
                text: "Delete all the data",
                explanation: "Only the duplicate needs fixing.",
              },
            ],
          },
          ms: {
            question: "Pelajar yang sama muncul dua kali dalam set data. Apakah tindakan pertama?",
            options: [
              {
                label: "A",
                text: "Semak entri dan buang pendua",
                explanation: "Membuang pendua memastikan bilangan tepat.",
              },
              {
                label: "B",
                text: "Abaikannya",
                explanation: "Pendua boleh mengganggu keputusan.",
              },
              { label: "C", text: "Tambah salinan ketiga", explanation: "Itu memburukkan ralat." },
              {
                label: "D",
                text: "Padam semua data",
                explanation: "Hanya pendua yang perlu dibaiki.",
              },
            ],
          },
        },
      },
    ],
  },
];
