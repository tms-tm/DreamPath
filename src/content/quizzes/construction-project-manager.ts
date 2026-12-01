import type { QuizContent } from "@/content/schemas";

export const CONSTRUCTION_PROJECT_MANAGER_QUIZZES: QuizContent[] = [
  {
    id: "quiz-con-1",
    careerId: "construction-project-manager",
    i18n: {
      en: {
        title: "Construction Planning Basics",
        description: "Test BIM, IBS, schedule honesty, accessible design, and site safety.",
      },
      ms: {
        title: "Asas Perancangan Pembinaan",
        description:
          "Uji BIM, IBS, kejujuran jadual, reka bentuk mesra akses, dan keselamatan tapak.",
      },
    },
    questions: [
      {
        id: "quiz-con-1-q1",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "What helps a team find a pipe clashing with a beam before building?",
            options: [
              {
                label: "A",
                text: "Painting the site",
                explanation: "Paint does not reveal design clashes.",
              },
              {
                label: "B",
                text: "A BIM model",
                explanation: "A shared 3D model shows where parts overlap.",
              },
              { label: "C", text: "A louder radio", explanation: "Radios do not check designs." },
              { label: "D", text: "A longer fence", explanation: "Fencing is unrelated." },
            ],
          },
          ms: {
            question:
              "Apakah yang membantu pasukan mengesan paip bertembung dengan rasuk sebelum membina?",
            options: [
              {
                label: "A",
                text: "Mengecat tapak",
                explanation: "Cat tidak mendedahkan pertembungan reka bentuk.",
              },
              {
                label: "B",
                text: "Model BIM",
                explanation: "Model 3D dikongsi menunjukkan bahagian yang bertindih.",
              },
              {
                label: "C",
                text: "Radio lebih kuat",
                explanation: "Radio tidak menyemak reka bentuk.",
              },
              { label: "D", text: "Pagar lebih panjang", explanation: "Pagar tiada kaitan." },
            ],
          },
        },
      },
      {
        id: "quiz-con-1-q2",
        skillId: "problem-solving",
        correctLabel: "A",
        i18n: {
          en: {
            question: "What is IBS?",
            options: [
              {
                label: "A",
                text: "Assembling factory-made building parts on site",
                explanation: "IBS uses prefabricated components.",
              },
              {
                label: "B",
                text: "A type of school exam",
                explanation: "IBS is a building method.",
              },
              { label: "C", text: "A brand of paint", explanation: "It is not a product brand." },
              {
                label: "D",
                text: "A traffic light system",
                explanation: "It is not about traffic.",
              },
            ],
          },
          ms: {
            question: "Apakah IBS?",
            options: [
              {
                label: "A",
                text: "Memasang komponen binaan buatan kilang di tapak",
                explanation: "IBS menggunakan komponen pasang siap.",
              },
              {
                label: "B",
                text: "Sejenis peperiksaan sekolah",
                explanation: "IBS ialah kaedah binaan.",
              },
              { label: "C", text: "Jenama cat", explanation: "Ia bukan jenama." },
              {
                label: "D",
                text: "Sistem lampu isyarat",
                explanation: "Ia bukan tentang trafik.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-con-1-q3",
        skillId: "communication",
        correctLabel: "C",
        i18n: {
          en: {
            question: "A task will be two weeks late. What should the project manager do?",
            options: [
              {
                label: "A",
                text: "Hide the delay",
                explanation: "Hidden delays grow into bigger problems.",
              },
              {
                label: "B",
                text: "Blame a random worker",
                explanation: "Blame does not fix the schedule.",
              },
              {
                label: "C",
                text: "Tell stakeholders early and present a revised plan",
                explanation: "Early notice lets everyone adjust.",
              },
              {
                label: "D",
                text: "Delete the schedule",
                explanation: "The team still needs a plan.",
              },
            ],
          },
          ms: {
            question: "Satu tugasan akan lewat dua minggu. Apakah tindakan pengurus projek?",
            options: [
              {
                label: "A",
                text: "Sembunyikan kelewatan",
                explanation: "Kelewatan tersembunyi menjadi masalah lebih besar.",
              },
              {
                label: "B",
                text: "Salahkan pekerja secara rawak",
                explanation: "Menyalahkan orang tidak membaiki jadual.",
              },
              {
                label: "C",
                text: "Maklumkan pihak berkepentingan lebih awal dan bentangkan rancangan baharu",
                explanation: "Makluman awal membolehkan semua menyesuaikan diri.",
              },
              {
                label: "D",
                text: "Padam jadual",
                explanation: "Pasukan tetap memerlukan rancangan.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-con-1-q4",
        skillId: "accessibility",
        correctLabel: "D",
        i18n: {
          en: {
            question: "Which feature makes a new community hall easier for wheelchair users?",
            options: [
              { label: "A", text: "Stairs only", explanation: "Stairs block wheelchair access." },
              { label: "B", text: "Narrow doorways", explanation: "Wheelchairs may not fit." },
              { label: "C", text: "Loose floor tiles", explanation: "Loose tiles are unsafe." },
              {
                label: "D",
                text: "A gentle ramp and wide doorways",
                explanation: "These let people enter independently.",
              },
            ],
          },
          ms: {
            question: "Ciri manakah memudahkan pengguna kerusi roda di dewan komuniti baharu?",
            options: [
              {
                label: "A",
                text: "Tangga sahaja",
                explanation: "Tangga menghalang akses kerusi roda.",
              },
              { label: "B", text: "Pintu sempit", explanation: "Kerusi roda mungkin tidak muat." },
              {
                label: "C",
                text: "Jubin lantai longgar",
                explanation: "Jubin longgar berbahaya.",
              },
              {
                label: "D",
                text: "Tanjakan landai dan pintu lebar",
                explanation: "Ini membolehkan orang masuk dengan berdikari.",
              },
            ],
          },
        },
      },
      {
        id: "quiz-con-1-q5",
        skillId: "problem-solving",
        correctLabel: "B",
        i18n: {
          en: {
            question: "A worker has no safety helmet in a hard-hat area. What should happen?",
            options: [
              {
                label: "A",
                text: "Let it pass this once",
                explanation: "One lapse can cause serious injury.",
              },
              {
                label: "B",
                text: "Stop them entering until they wear the required equipment",
                explanation: "Protective equipment rules apply to everyone.",
              },
              {
                label: "C",
                text: "Take a photo and laugh",
                explanation: "That does not protect anyone.",
              },
              {
                label: "D",
                text: "Ask them to work faster",
                explanation: "Speed adds more risk.",
              },
            ],
          },
          ms: {
            question:
              "Seorang pekerja tidak memakai topi keselamatan di kawasan wajib topi. Apakah yang patut berlaku?",
            options: [
              {
                label: "A",
                text: "Biarkan sekali ini",
                explanation: "Satu kelalaian boleh menyebabkan kecederaan serius.",
              },
              {
                label: "B",
                text: "Halang masuk sehingga memakai peralatan yang diwajibkan",
                explanation: "Peraturan peralatan perlindungan terpakai kepada semua.",
              },
              {
                label: "C",
                text: "Ambil gambar dan ketawa",
                explanation: "Itu tidak melindungi sesiapa.",
              },
              {
                label: "D",
                text: "Minta mereka bekerja lebih laju",
                explanation: "Kelajuan menambah risiko.",
              },
            ],
          },
        },
      },
    ],
  },
];
