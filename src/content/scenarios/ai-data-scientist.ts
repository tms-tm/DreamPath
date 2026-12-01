import type { ScenarioContent } from "@/content/schemas";

export const AI_DATA_SCIENTIST_SCENARIOS: ScenarioContent[] = [
  {
    id: "ai-case-1",
    careerId: "ai-data-scientist",
    startNodeId: "ai-case-1-n1",
    i18n: {
      en: {
        title: "Predict the Canteen Rush",
        categoryBadge: "Machine Learning · AI & Data Scientist",
        description: "The canteen wants to predict busy days so less food is wasted.",
      },
      ms: {
        title: "Ramal Kesesakan Kantin",
        categoryBadge: "Pembelajaran Mesin · Saintis AI & Data",
        description: "Kantin mahu meramal hari sibuk supaya kurang makanan dibazirkan.",
      },
    },
    nodes: [
      {
        nodeId: "ai-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "What do you do before trusting a forecast?",
            npcName: "Dr. Lim",
            npcRole: "Senior Data Scientist",
            npcDialogue: "We have two months of sales, but some days are blank. What is your plan?",
          },
          ms: {
            prompt: "Apakah yang anda lakukan sebelum mempercayai ramalan?",
            npcName: "Dr. Lim",
            npcRole: "Saintis Data Kanan",
            npcDialogue:
              "Kita ada data jualan dua bulan, tetapi ada hari yang kosong. Apakah rancangan anda?",
          },
        },
        choices: [
          {
            choiceId: "ai-case-1-good",
            nextNodeId: "ai-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Check the blank days, clean the data, then test on days the model has not seen",
                explanation:
                  "Clean data and testing on unseen days show whether the predictions can be trusted.",
              },
              ms: {
                label:
                  "Semak hari yang kosong, bersihkan data, kemudian uji pada hari yang belum dilihat model",
                explanation:
                  "Data bersih dan ujian pada hari baharu menunjukkan sama ada ramalan boleh dipercayai.",
              },
            },
          },
          {
            choiceId: "ai-case-1-bad",
            nextNodeId: "ai-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Fill every blank with zero and report 100% accuracy",
                explanation:
                  "Made-up zeros distort the pattern, and accuracy must be measured honestly.",
              },
              ms: {
                label: "Isi semua ruang kosong dengan sifar dan laporkan ketepatan 100%",
                explanation:
                  "Sifar rekaan memesongkan corak, dan ketepatan mesti diukur dengan jujur.",
              },
            },
          },
        ],
      },
      {
        nodeId: "ai-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Reliable Forecast!" },
          ms: { prompt: "Ramalan Boleh Dipercayai!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Reliable Forecast!",
              summary: "The canteen now cooks closer to real demand and wastes less food.",
            },
            ms: {
              title: "Ramalan Boleh Dipercayai!",
              summary: "Kantin kini memasak mengikut permintaan sebenar dan kurang membazir.",
            },
          },
        },
      },
      {
        nodeId: "ai-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Misleading Forecast" },
          ms: { prompt: "Ramalan Mengelirukan" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Misleading Forecast",
              summary: "Check data quality and test honestly before sharing predictions.",
            },
            ms: {
              title: "Ramalan Mengelirukan",
              summary: "Semak kualiti data dan uji dengan jujur sebelum berkongsi ramalan.",
            },
          },
        },
      },
    ],
  },
  {
    id: "ai-case-2",
    careerId: "ai-data-scientist",
    startNodeId: "ai-case-2-n1",
    i18n: {
      en: {
        title: "Is the Recommendation Fair?",
        categoryBadge: "Responsible AI · AI & Data Scientist",
        description: "A club suggestion tool keeps recommending robotics mostly to boys.",
      },
      ms: {
        title: "Adilkah Cadangan Ini?",
        categoryBadge: "AI Bertanggungjawab · Saintis AI & Data",
        description:
          "Alat cadangan kelab kerap mencadangkan robotik kebanyakannya kepada pelajar lelaki.",
      },
    },
    nodes: [
      {
        nodeId: "ai-case-2-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "Which fix is the most responsible?",
            npcName: "Dr. Lim",
            npcRole: "Senior Data Scientist",
            npcDialogue:
              "The pattern seems to come from old sign-up records. How should we handle it?",
          },
          ms: {
            prompt: "Penyelesaian manakah paling bertanggungjawab?",
            npcName: "Dr. Lim",
            npcRole: "Saintis Data Kanan",
            npcDialogue:
              "Corak ini nampaknya datang daripada rekod pendaftaran lama. Bagaimana kita menanganinya?",
          },
        },
        choices: [
          {
            choiceId: "ai-case-2-bad",
            nextNodeId: "ai-case-2-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Keep it, because a computer is always objective",
                explanation: "Models copy the patterns in their data, including unfair ones.",
              },
              ms: {
                label: "Kekalkannya kerana komputer sentiasa objektif",
                explanation: "Model meniru corak dalam data, termasuk yang tidak adil.",
              },
            },
          },
          {
            choiceId: "ai-case-2-good",
            nextNodeId: "ai-case-2-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Review the data for bias, stop using gender as a signal, and compare results across groups",
                explanation: "Checking both data and outcomes helps catch unfair patterns.",
              },
              ms: {
                label:
                  "Semak bias dalam data, hentikan penggunaan jantina sebagai isyarat, dan bandingkan keputusan antara kumpulan",
                explanation: "Menyemak data dan hasil membantu mengesan corak yang tidak adil.",
              },
            },
          },
        ],
      },
      {
        nodeId: "ai-case-2-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Fairer Suggestions!" },
          ms: { prompt: "Cadangan Lebih Adil!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Fairer Suggestions!",
              summary: "Students now see clubs that match their own interests.",
            },
            ms: {
              title: "Cadangan Lebih Adil!",
              summary: "Pelajar kini melihat kelab yang sepadan dengan minat mereka sendiri.",
            },
          },
        },
      },
      {
        nodeId: "ai-case-2-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Bias Left In" },
          ms: { prompt: "Bias Masih Kekal" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Bias Left In",
              summary: "AI is only as fair as the data and checks behind it.",
            },
            ms: {
              title: "Bias Masih Kekal",
              summary: "Keadilan AI bergantung pada data dan semakan di belakangnya.",
            },
          },
        },
      },
    ],
  },
];
