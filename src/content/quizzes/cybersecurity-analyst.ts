import type { QuizContent } from "@/content/schemas";

export const CYBERSECURITY_ANALYST_QUIZZES: QuizContent[] = [
  {
    id: "quiz-cyber-1",
    careerId: "cybersecurity-analyst",
    i18n: {
      en: {
        title: "Staying Safe Online",
        description:
          "Test passphrases, phishing, login protection, updates, and ethical reporting.",
      },
      ms: {
        title: "Kekal Selamat Dalam Talian",
        description:
          "Uji frasa laluan, pancingan data, perlindungan log masuk, kemas kini, dan pelaporan beretika.",
      },
    },
    questions: [
      {
        id: "quiz-cyber-1-q1",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Which password is the strongest?",
            options: [
              {
                label: "A",
                text: "123456",
                explanation: "This is among the first guesses attackers try.",
              },
              {
                label: "B",
                text: "A long, unique passphrase of several unrelated words",
                explanation: "Length and uniqueness make guessing much harder.",
              },
              {
                label: "C",
                text: "Your birthday",
                explanation: "Birthdays are easy to find out.",
              },
              {
                label: "D",
                text: "password",
                explanation: "This common word is cracked instantly.",
              },
            ],
          },
          ms: {
            question: "Kata laluan manakah paling kukuh?",
            options: [
              { label: "A", text: "123456", explanation: "Ini antara tekaan pertama penyerang." },
              {
                label: "B",
                text: "Frasa laluan panjang dan unik daripada beberapa perkataan tidak berkaitan",
                explanation: "Panjang dan keunikan menyukarkan tekaan.",
              },
              {
                label: "C",
                text: "Tarikh lahir anda",
                explanation: "Tarikh lahir mudah diketahui.",
              },
              {
                label: "D",
                text: "password",
                explanation: "Perkataan lazim ini dipecahkan serta-merta.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-cyber-1-q2",
        skillId: "communication",
        correctLabel: "C",
        i18n: {
          en: {
            question:
              "A message says your account closes in 5 minutes unless you send your password. What should you do?",
            options: [
              {
                label: "A",
                text: "Reply quickly with the password",
                explanation: "Real services do not ask for your password this way.",
              },
              { label: "B", text: "Forward it to friends", explanation: "That spreads the trap." },
              {
                label: "C",
                text: "Do not reply; check through the official app or website and report it",
                explanation: "Checking officially avoids the scam and warns others.",
              },
              {
                label: "D",
                text: "Click the link to see",
                explanation: "The link may steal your details.",
              },
            ],
          },
          ms: {
            question:
              "Satu mesej mengatakan akaun anda ditutup dalam 5 minit jika kata laluan tidak dihantar. Apakah tindakan anda?",
            options: [
              {
                label: "A",
                text: "Balas segera dengan kata laluan",
                explanation: "Perkhidmatan sebenar tidak meminta kata laluan begini.",
              },
              {
                label: "B",
                text: "Majukan kepada rakan",
                explanation: "Itu menyebarkan perangkap.",
              },
              {
                label: "C",
                text: "Jangan balas; semak melalui aplikasi atau laman rasmi dan laporkan",
                explanation:
                  "Semakan rasmi mengelakkan penipuan dan memberi amaran kepada orang lain.",
              },
              {
                label: "D",
                text: "Klik pautan untuk melihat",
                explanation: "Pautan itu mungkin mencuri maklumat anda.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-cyber-1-q3",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "What does multi-factor authentication add?",
            options: [
              {
                label: "A",
                text: "A second proof of identity",
                explanation: "A stolen password alone is no longer enough.",
              },
              { label: "B", text: "Faster internet", explanation: "It does not change speed." },
              { label: "C", text: "A bigger screen", explanation: "It is a login protection." },
              {
                label: "D",
                text: "More advertisements",
                explanation: "It is unrelated to advertising.",
              },
            ],
          },
          ms: {
            question: "Apakah yang ditambah oleh pengesahan berbilang faktor?",
            options: [
              {
                label: "A",
                text: "Bukti identiti kedua",
                explanation: "Kata laluan yang dicuri sahaja tidak lagi mencukupi.",
              },
              {
                label: "B",
                text: "Internet lebih laju",
                explanation: "Ia tidak mengubah kelajuan.",
              },
              { label: "C", text: "Skrin lebih besar", explanation: "Ia perlindungan log masuk." },
              {
                label: "D",
                text: "Lebih banyak iklan",
                explanation: "Ia tiada kaitan dengan iklan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-cyber-1-q4",
        skillId: "problem-solving",
        correctLabel: "D",
        i18n: {
          en: {
            question: "Why install software updates?",
            options: [
              {
                label: "A",
                text: "To make the phone heavier",
                explanation: "Updates do not add weight.",
              },
              {
                label: "B",
                text: "To delete all passwords",
                explanation: "Updates do not do that.",
              },
              {
                label: "C",
                text: "To remove your photos",
                explanation: "Updates should not remove your files.",
              },
              {
                label: "D",
                text: "To fix security weaknesses attackers could use",
                explanation: "Patching closes known holes.",
              },
            ],
          },
          ms: {
            question: "Mengapakah kemas kini perisian dipasang?",
            options: [
              {
                label: "A",
                text: "Untuk menjadikan telefon lebih berat",
                explanation: "Kemas kini tidak menambah berat.",
              },
              {
                label: "B",
                text: "Untuk memadam semua kata laluan",
                explanation: "Kemas kini tidak berbuat demikian.",
              },
              {
                label: "C",
                text: "Untuk membuang foto anda",
                explanation: "Kemas kini tidak sepatutnya membuang fail.",
              },
              {
                label: "D",
                text: "Untuk membaiki kelemahan keselamatan yang boleh dieksploitasi penyerang",
                explanation: "Tampalan menutup lubang keselamatan yang diketahui.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-cyber-1-q5",
        skillId: "communication",
        correctLabel: "B",
        i18n: {
          en: {
            question: "You notice a weakness in a school website. What is the ethical action?",
            options: [
              {
                label: "A",
                text: "Use it to change marks",
                explanation: "That is unauthorised access and against the law.",
              },
              {
                label: "B",
                text: "Tell a teacher or the site owner and do not exploit it",
                explanation: "Responsible reporting protects everyone.",
              },
              {
                label: "C",
                text: "Post instructions online",
                explanation: "Others could abuse it.",
              },
              {
                label: "D",
                text: "Try it on other schools",
                explanation: "Testing systems without permission is not allowed.",
              },
            ],
          },
          ms: {
            question: "Anda perasan kelemahan pada laman web sekolah. Apakah tindakan beretika?",
            options: [
              {
                label: "A",
                text: "Gunakannya untuk mengubah markah",
                explanation: "Itu akses tanpa kebenaran dan menyalahi undang-undang.",
              },
              {
                label: "B",
                text: "Maklumkan guru atau pemilik laman dan jangan eksploitasi",
                explanation: "Pelaporan bertanggungjawab melindungi semua.",
              },
              {
                label: "C",
                text: "Siarkan cara menggunakannya dalam talian",
                explanation: "Orang lain boleh menyalahgunakannya.",
              },
              {
                label: "D",
                text: "Cuba pada sekolah lain",
                explanation: "Menguji sistem tanpa kebenaran tidak dibenarkan.",
              },
            ],
          },
        },
      },
    ],
  },
];
