import type { QuizContent } from "@/content/schemas";

export const ISLAMIC_FINTECH_SPECIALIST_QUIZZES: QuizContent[] = [
  {
    id: "quiz-fin-1",
    careerId: "islamic-fintech-specialist",
    i18n: {
      en: {
        title: "Islamic Fintech Basics",
        description:
          "Test Shariah principles, identity checks, Sukuk, inclusive design, and fraud flags.",
      },
      ms: {
        title: "Asas Fintech Islam",
        description:
          "Uji prinsip Syariah, semakan identiti, Sukuk, reka bentuk inklusif, dan petanda penipuan.",
      },
    },
    questions: [
      {
        id: "quiz-fin-1-q1",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question: "Which of these does Islamic finance prohibit?",
            options: [
              { label: "A", text: "Saving money", explanation: "Saving is permitted." },
              { label: "B", text: "Honest trade", explanation: "Fair trade is encouraged." },
              {
                label: "C",
                text: "Riba (interest)",
                explanation: "Riba is prohibited under Shariah principles.",
              },
              { label: "D", text: "Using a calculator", explanation: "Tools are not prohibited." },
            ],
          },
          ms: {
            question: "Yang manakah dilarang dalam kewangan Islam?",
            options: [
              { label: "A", text: "Menyimpan wang", explanation: "Menyimpan wang dibenarkan." },
              {
                label: "B",
                text: "Perdagangan yang jujur",
                explanation: "Perdagangan adil digalakkan.",
              },
              { label: "C", text: "Riba", explanation: "Riba dilarang di bawah prinsip Syariah." },
              { label: "D", text: "Menggunakan kalkulator", explanation: "Alat tidak dilarang." },
            ],
          },
        },
      },
      {
        id: "quiz-fin-1-q2",
        skillId: "communication",
        correctLabel: "A",
        i18n: {
          en: {
            question: "What does 'Know Your Customer' (KYC) mean for a digital bank?",
            options: [
              {
                label: "A",
                text: "Verifying who a customer is before opening an account",
                explanation: "Identity checks help prevent fraud and money laundering.",
              },
              {
                label: "B",
                text: "Guessing a customer's favourite food",
                explanation: "KYC is about identity and risk.",
              },
              {
                label: "C",
                text: "Selling customer details",
                explanation: "That would breach privacy.",
              },
              {
                label: "D",
                text: "Skipping identity checks",
                explanation: "KYC requires those checks.",
              },
            ],
          },
          ms: {
            question: "Apakah maksud 'Kenali Pelanggan Anda' (KYC) bagi bank digital?",
            options: [
              {
                label: "A",
                text: "Mengesahkan identiti pelanggan sebelum membuka akaun",
                explanation:
                  "Semakan identiti membantu mencegah penipuan dan pengubahan wang haram.",
              },
              {
                label: "B",
                text: "Meneka makanan kegemaran pelanggan",
                explanation: "KYC berkaitan identiti dan risiko.",
              },
              {
                label: "C",
                text: "Menjual butiran pelanggan",
                explanation: "Itu melanggar privasi.",
              },
              {
                label: "D",
                text: "Melangkau semakan identiti",
                explanation: "KYC mewajibkan semakan itu.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-fin-1-q3",
        skillId: "problem-solving",
        correctLabel: "D",
        i18n: {
          en: {
            question: "What are Sukuk?",
            options: [
              {
                label: "A",
                text: "Mobile games",
                explanation: "Sukuk are financial instruments.",
              },
              { label: "B", text: "A type of password", explanation: "They are not login tools." },
              {
                label: "C",
                text: "Loans with hidden interest",
                explanation: "Interest-based lending is not Shariah-compliant.",
              },
              {
                label: "D",
                text: "Shariah-compliant certificates linked to assets or projects",
                explanation: "Returns come from the underlying assets or activity.",
              },
            ],
          },
          ms: {
            question: "Apakah Sukuk?",
            options: [
              {
                label: "A",
                text: "Permainan mudah alih",
                explanation: "Sukuk ialah instrumen kewangan.",
              },
              { label: "B", text: "Sejenis kata laluan", explanation: "Ia bukan alat log masuk." },
              {
                label: "C",
                text: "Pinjaman dengan faedah tersembunyi",
                explanation: "Pinjaman berfaedah tidak patuh Syariah.",
              },
              {
                label: "D",
                text: "Sijil patuh Syariah yang dikaitkan dengan aset atau projek",
                explanation: "Pulangan datang daripada aset atau aktiviti asas.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-fin-1-q4",
        skillId: "accessibility",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Older customers find an e-wallet hard to use. What improves it?",
            options: [
              {
                label: "A",
                text: "Smaller text and more jargon",
                explanation: "That makes it harder.",
              },
              {
                label: "B",
                text: "Plain language, readable text, and simple steps",
                explanation: "Clear design helps everyone use money services safely.",
              },
              { label: "C", text: "Hiding the fees", explanation: "Fees must be transparent." },
              {
                label: "D",
                text: "Removing the help button",
                explanation: "People need access to help.",
              },
            ],
          },
          ms: {
            question: "Pelanggan warga emas sukar menggunakan e-dompet. Apakah penambahbaikan?",
            options: [
              {
                label: "A",
                text: "Tulisan lebih kecil dan lebih banyak jargon",
                explanation: "Itu menjadikannya lebih sukar.",
              },
              {
                label: "B",
                text: "Bahasa mudah, tulisan jelas, dan langkah ringkas",
                explanation:
                  "Reka bentuk jelas membantu semua menggunakan perkhidmatan dengan selamat.",
              },
              { label: "C", text: "Menyembunyikan caj", explanation: "Caj mesti telus." },
              {
                label: "D",
                text: "Membuang butang bantuan",
                explanation: "Pengguna memerlukan bantuan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-fin-1-q5",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Many large transfers suddenly appear on a new account. What should happen?",
            options: [
              {
                label: "A",
                text: "Ignore them",
                explanation: "Unusual activity needs attention.",
              },
              {
                label: "B",
                text: "Flag them for review under anti-money-laundering checks",
                explanation: "Trained staff review suspicious patterns.",
              },
              {
                label: "C",
                text: "Post the account on social media",
                explanation: "That breaches privacy.",
              },
              { label: "D", text: "Delete the records", explanation: "Records must be kept." },
            ],
          },
          ms: {
            question:
              "Banyak pindahan besar tiba-tiba muncul pada akaun baharu. Apakah yang patut berlaku?",
            options: [
              {
                label: "A",
                text: "Abaikannya",
                explanation: "Aktiviti luar biasa perlu diberi perhatian.",
              },
              {
                label: "B",
                text: "Tandakan untuk semakan pencegahan pengubahan wang haram",
                explanation: "Kakitangan terlatih menyemak corak mencurigakan.",
              },
              {
                label: "C",
                text: "Siarkan akaun di media sosial",
                explanation: "Itu melanggar privasi.",
              },
              { label: "D", text: "Padam rekod", explanation: "Rekod mesti disimpan." },
            ],
          },
        },
      },
    ],
  },
];
