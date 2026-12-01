import type { QuizContent } from "@/content/schemas";

export const HEALTHCARE_NURSING_QUIZZES: QuizContent[] = [
  {
    id: "quiz-nurse-1",
    careerId: "healthcare-nursing",
    i18n: {
      en: {
        title: "Patient Care Basics",
        description: "Test vital signs, clear explanations, hygiene, comfort, and patient safety.",
      },
      ms: {
        title: "Asas Penjagaan Pesakit",
        description:
          "Uji tanda vital, penerangan jelas, kebersihan, keselesaan, dan keselamatan pesakit.",
      },
    },
    questions: [
      {
        id: "quiz-nurse-1-q1",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Which of these is a vital sign?",
            options: [
              {
                label: "A",
                text: "Favourite colour",
                explanation: "This tells nothing about body function.",
              },
              {
                label: "B",
                text: "Pulse rate",
                explanation: "Pulse shows how fast the heart is beating.",
              },
              {
                label: "C",
                text: "Shoe size",
                explanation: "Shoe size is not a health warning sign.",
              },
              { label: "D", text: "School name", explanation: "This is not a body measurement." },
            ],
          },
          ms: {
            question: "Yang manakah merupakan tanda vital?",
            options: [
              {
                label: "A",
                text: "Warna kegemaran",
                explanation: "Ini tidak menunjukkan fungsi badan.",
              },
              {
                label: "B",
                text: "Kadar nadi",
                explanation: "Nadi menunjukkan kepantasan denyutan jantung.",
              },
              {
                label: "C",
                text: "Saiz kasut",
                explanation: "Saiz kasut bukan tanda amaran kesihatan.",
              },
              { label: "D", text: "Nama sekolah", explanation: "Ini bukan ukuran badan." },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-1-q2",
        skillId: "accessibility",
        correctLabel: "C",
        i18n: {
          en: {
            question: "A patient finds the medicine instructions hard to read. What helps most?",
            options: [
              {
                label: "A",
                text: "Give a longer leaflet in tiny print",
                explanation: "Smaller text makes it harder.",
              },
              {
                label: "B",
                text: "Tell them to guess",
                explanation: "Guessing with medicine is dangerous.",
              },
              {
                label: "C",
                text: "Explain simply, use large print, and ask them to repeat it back",
                explanation: "Repeating back confirms they understood.",
              },
              {
                label: "D",
                text: "Skip the explanation",
                explanation: "Patients need to understand their medicine.",
              },
            ],
          },
          ms: {
            question: "Pesakit sukar membaca arahan ubat. Apakah bantuan terbaik?",
            options: [
              {
                label: "A",
                text: "Beri risalah lebih panjang dengan tulisan kecil",
                explanation: "Tulisan kecil menjadikannya lebih sukar.",
              },
              {
                label: "B",
                text: "Suruh mereka meneka",
                explanation: "Meneka dalam pengambilan ubat berbahaya.",
              },
              {
                label: "C",
                text: "Terangkan dengan mudah, guna tulisan besar, dan minta mereka ulang semula",
                explanation: "Mengulang semula mengesahkan mereka faham.",
              },
              {
                label: "D",
                text: "Langkau penerangan",
                explanation: "Pesakit perlu memahami ubat mereka.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-1-q3",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "When should a nurse clean their hands?",
            options: [
              {
                label: "A",
                text: "Before and after touching each patient",
                explanation: "This stops germs moving between patients.",
              },
              {
                label: "B",
                text: "Only at the end of the week",
                explanation: "Germs spread within minutes.",
              },
              {
                label: "C",
                text: "Only when hands look dirty",
                explanation: "Germs are usually invisible.",
              },
              {
                label: "D",
                text: "Never, if wearing a uniform",
                explanation: "A uniform does not clean hands.",
              },
            ],
          },
          ms: {
            question: "Bilakah jururawat patut membersihkan tangan?",
            options: [
              {
                label: "A",
                text: "Sebelum dan selepas menyentuh setiap pesakit",
                explanation: "Ini menghalang kuman berpindah antara pesakit.",
              },
              {
                label: "B",
                text: "Hanya pada hujung minggu",
                explanation: "Kuman merebak dalam beberapa minit.",
              },
              {
                label: "C",
                text: "Hanya apabila tangan nampak kotor",
                explanation: "Kuman biasanya tidak kelihatan.",
              },
              {
                label: "D",
                text: "Tidak perlu jika memakai uniform",
                explanation: "Uniform tidak membersihkan tangan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-1-q4",
        skillId: "communication",
        correctLabel: "D",
        i18n: {
          en: {
            question: "A patient is nervous before a blood test. What should you do?",
            options: [
              { label: "A", text: "Ignore them", explanation: "Ignoring worry increases stress." },
              {
                label: "B",
                text: "Promise it will not hurt at all",
                explanation: "False promises damage trust.",
              },
              {
                label: "C",
                text: "Rush without speaking",
                explanation: "Silence can feel frightening.",
              },
              {
                label: "D",
                text: "Explain calmly what will happen and listen to their worry",
                explanation: "Honest, calm communication helps patients feel safe.",
              },
            ],
          },
          ms: {
            question: "Pesakit gementar sebelum ujian darah. Apakah tindakan anda?",
            options: [
              {
                label: "A",
                text: "Abaikan mereka",
                explanation: "Mengabaikan kebimbangan menambah tekanan.",
              },
              {
                label: "B",
                text: "Janji ia tidak akan sakit langsung",
                explanation: "Janji palsu merosakkan kepercayaan.",
              },
              {
                label: "C",
                text: "Tergesa-gesa tanpa bercakap",
                explanation: "Berdiam diri boleh menakutkan.",
              },
              {
                label: "D",
                text: "Terangkan dengan tenang dan dengar kebimbangan mereka",
                explanation: "Komunikasi jujur dan tenang membantu pesakit berasa selamat.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-1-q5",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "Why check a patient's identity before giving medicine?",
            options: [
              {
                label: "A",
                text: "To practise spelling",
                explanation: "The check is about safety.",
              },
              {
                label: "B",
                text: "So the right patient receives the right medicine",
                explanation: "Identity checks prevent serious mistakes.",
              },
              {
                label: "C",
                text: "To make the visit longer",
                explanation: "Length is not the purpose.",
              },
              {
                label: "D",
                text: "To collect signatures",
                explanation: "Signatures are not the reason.",
              },
            ],
          },
          ms: {
            question: "Mengapakah identiti pesakit disemak sebelum memberi ubat?",
            options: [
              {
                label: "A",
                text: "Untuk berlatih mengeja",
                explanation: "Semakan ini untuk keselamatan.",
              },
              {
                label: "B",
                text: "Supaya pesakit yang betul menerima ubat yang betul",
                explanation: "Semakan identiti mengelakkan kesilapan serius.",
              },
              {
                label: "C",
                text: "Untuk memanjangkan lawatan",
                explanation: "Tempoh bukan tujuannya.",
              },
              {
                label: "D",
                text: "Untuk mengumpul tandatangan",
                explanation: "Tandatangan bukan sebabnya.",
              },
            ],
          },
        },
      },
    ],
  },
  {
    id: "quiz-nurse-2",
    careerId: "healthcare-nursing",
    i18n: {
      en: {
        title: "Emergencies & Teamwork",
        description: "Practise first response, handover, privacy, triage, and reporting.",
      },
      ms: {
        title: "Kecemasan & Kerja Berpasukan",
        description: "Latih tindakan awal, serahan tugas, privasi, triage, dan pelaporan.",
      },
    },
    questions: [
      {
        id: "quiz-nurse-2-q1",
        skillId: "problem-solving",
        correctLabel: "C",
        i18n: {
          en: {
            question:
              "You find someone collapsed and not responding. As a student, what is the safest first step?",
            options: [
              {
                label: "A",
                text: "Give them food",
                explanation: "An unresponsive person could choke.",
              },
              { label: "B", text: "Walk away quietly", explanation: "They need help quickly." },
              {
                label: "C",
                text: "Check the area is safe, call 999, and get a trusted adult",
                explanation: "999 is Malaysia's emergency number; getting help fast matters most.",
              },
              {
                label: "D",
                text: "Pull them up to walk",
                explanation: "Moving them may cause injury.",
              },
            ],
          },
          ms: {
            question:
              "Anda menemui seseorang rebah dan tidak bertindak balas. Sebagai pelajar, apakah langkah paling selamat?",
            options: [
              {
                label: "A",
                text: "Beri mereka makanan",
                explanation: "Orang yang tidak sedar boleh tercekik.",
              },
              {
                label: "B",
                text: "Beredar senyap-senyap",
                explanation: "Mereka perlukan bantuan segera.",
              },
              {
                label: "C",
                text: "Pastikan kawasan selamat, hubungi 999, dan panggil orang dewasa",
                explanation:
                  "999 ialah talian kecemasan Malaysia; mendapatkan bantuan segera paling penting.",
              },
              {
                label: "D",
                text: "Tarik mereka supaya berjalan",
                explanation: "Menggerakkan mereka boleh mencederakan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-2-q2",
        skillId: "communication",
        correctLabel: "A",
        i18n: {
          en: {
            question: "What should a nurse include when handing over to the next shift?",
            options: [
              {
                label: "A",
                text: "The patient's condition, care given, and what to watch for",
                explanation: "A clear handover keeps care safe and continuous.",
              },
              {
                label: "B",
                text: "Gossip about visitors",
                explanation: "Gossip is unprofessional.",
              },
              {
                label: "C",
                text: "Nothing, they will find out",
                explanation: "Missing information can harm patients.",
              },
              {
                label: "D",
                text: "The lunch menu",
                explanation: "It does not help patient care.",
              },
            ],
          },
          ms: {
            question: "Apakah yang patut jururawat nyatakan semasa serahan tugas syif?",
            options: [
              {
                label: "A",
                text: "Keadaan pesakit, rawatan diberi, dan perkara yang perlu dipantau",
                explanation: "Serahan yang jelas memastikan penjagaan selamat dan berterusan.",
              },
              {
                label: "B",
                text: "Gosip tentang pelawat",
                explanation: "Bergosip tidak profesional.",
              },
              {
                label: "C",
                text: "Tiada, mereka akan tahu sendiri",
                explanation: "Maklumat tertinggal boleh memudaratkan pesakit.",
              },
              {
                label: "D",
                text: "Menu makan tengah hari",
                explanation: "Ia tidak membantu penjagaan pesakit.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-2-q3",
        skillId: "accessibility",
        correctLabel: "D",
        i18n: {
          en: {
            question: "Who may open a patient's electronic health record?",
            options: [
              {
                label: "A",
                text: "Anyone who is curious",
                explanation: "Curiosity is not permission.",
              },
              {
                label: "B",
                text: "Friends of the nurse",
                explanation: "Friends have no right to the record.",
              },
              {
                label: "C",
                text: "People on social media",
                explanation: "Records must stay private.",
              },
              {
                label: "D",
                text: "Authorised staff who need it to care for the patient",
                explanation: "Access is limited to people with a care reason.",
              },
            ],
          },
          ms: {
            question: "Siapakah boleh membuka rekod kesihatan elektronik pesakit?",
            options: [
              {
                label: "A",
                text: "Sesiapa yang ingin tahu",
                explanation: "Rasa ingin tahu bukan kebenaran.",
              },
              {
                label: "B",
                text: "Rakan jururawat",
                explanation: "Rakan tidak berhak melihat rekod.",
              },
              {
                label: "C",
                text: "Orang di media sosial",
                explanation: "Rekod mesti dirahsiakan.",
              },
              {
                label: "D",
                text: "Kakitangan dibenarkan yang memerlukannya untuk merawat pesakit",
                explanation: "Akses terhad kepada mereka yang terlibat dalam rawatan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-2-q4",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "In triage, who is treated first?",
            options: [
              {
                label: "A",
                text: "Whoever arrived first, always",
                explanation: "Arrival order is not the main rule.",
              },
              {
                label: "B",
                text: "The person with the most urgent condition",
                explanation: "Triage ranks patients by urgency.",
              },
              {
                label: "C",
                text: "The loudest person",
                explanation: "Volume does not show urgency.",
              },
              {
                label: "D",
                text: "The youngest, always",
                explanation: "Age alone does not decide.",
              },
            ],
          },
          ms: {
            question: "Dalam triage, siapakah dirawat dahulu?",
            options: [
              {
                label: "A",
                text: "Sentiasa yang tiba dahulu",
                explanation: "Turutan ketibaan bukan peraturan utama.",
              },
              {
                label: "B",
                text: "Orang dengan keadaan paling kritikal",
                explanation: "Triage menyusun pesakit mengikut tahap kecemasan.",
              },
              {
                label: "C",
                text: "Orang yang paling bising",
                explanation: "Suara kuat tidak menunjukkan tahap kecemasan.",
              },
              {
                label: "D",
                text: "Sentiasa yang paling muda",
                explanation: "Umur sahaja bukan penentu.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-nurse-2-q5",
        skillId: "communication",
        correctLabel: "C",
        i18n: {
          en: {
            question: "A reading is much higher than before. What should a student nurse do?",
            options: [
              {
                label: "A",
                text: "Change the number to look normal",
                explanation: "Altering records is dangerous and dishonest.",
              },
              {
                label: "B",
                text: "Wait until tomorrow",
                explanation: "Delay can put the patient at risk.",
              },
              {
                label: "C",
                text: "Recheck it and report it to the senior nurse promptly",
                explanation: "Rechecking and reporting lets the team act early.",
              },
              {
                label: "D",
                text: "Delete the record",
                explanation: "Records must be kept accurately.",
              },
            ],
          },
          ms: {
            question:
              "Satu bacaan jauh lebih tinggi daripada sebelumnya. Apakah tindakan pelatih jururawat?",
            options: [
              {
                label: "A",
                text: "Ubah nombor supaya nampak biasa",
                explanation: "Mengubah rekod berbahaya dan tidak jujur.",
              },
              {
                label: "B",
                text: "Tunggu hingga esok",
                explanation: "Kelewatan boleh membahayakan pesakit.",
              },
              {
                label: "C",
                text: "Semak semula dan segera laporkan kepada jururawat kanan",
                explanation: "Semakan dan laporan membolehkan pasukan bertindak awal.",
              },
              {
                label: "D",
                text: "Padam rekod",
                explanation: "Rekod mesti disimpan dengan tepat.",
              },
            ],
          },
        },
      },
    ],
  },
];
