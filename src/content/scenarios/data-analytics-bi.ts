import type { ScenarioContent } from "@/content/schemas";

export const DATA_ANALYTICS_BI_SCENARIOS: ScenarioContent[] = [
  {
    id: "da-case-1",
    careerId: "data-analytics-bi",
    startNodeId: "da-case-1-n1",
    i18n: {
      en: {
        title: "Why Did Library Visits Drop?",
        categoryBadge: "Business Reporting · Data Analytics",
        description: "The school library dashboard shows visits fell sharply last month.",
      },
      ms: {
        title: "Mengapa Lawatan Perpustakaan Merosot?",
        categoryBadge: "Pelaporan Perniagaan · Analitik Data",
        description:
          "Papan pemuka perpustakaan sekolah menunjukkan lawatan merosot mendadak bulan lalu.",
      },
    },
    nodes: [
      {
        nodeId: "da-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "Choose your next step.",
            npcName: "Mr. Wong",
            npcRole: "BI Team Lead",
            npcDialogue: "The principal wants an explanation by Friday. What will you do?",
          },
          ms: {
            prompt: "Pilih langkah seterusnya.",
            npcName: "En. Wong",
            npcRole: "Ketua Pasukan BI",
            npcDialogue: "Pengetua mahu penjelasan sebelum Jumaat. Apakah yang akan anda lakukan?",
          },
        },
        choices: [
          {
            choiceId: "da-case-1-bad",
            nextNodeId: "da-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Report that students dislike reading, without checking anything else",
                explanation: "A conclusion without evidence can lead to the wrong decision.",
              },
              ms: {
                label: "Laporkan pelajar tidak suka membaca tanpa menyemak apa-apa",
                explanation: "Kesimpulan tanpa bukti boleh membawa kepada keputusan yang salah.",
              },
            },
          },
          {
            choiceId: "da-case-1-good",
            nextNodeId: "da-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Check the data for gaps, compare with the school calendar, and report what the evidence supports",
                explanation:
                  "Checking context stops a holiday or recording error being mistaken for lost interest.",
              },
              ms: {
                label:
                  "Semak jurang dalam data, bandingkan dengan takwim sekolah, dan laporkan apa yang disokong bukti",
                explanation:
                  "Menyemak konteks mengelakkan cuti atau ralat rekod disalah anggap sebagai hilang minat.",
              },
            },
          },
        ],
      },
      {
        nodeId: "da-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Clear Insight!" },
          ms: { prompt: "Pemahaman Jelas!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Clear Insight!",
              summary: "You found that a two-week holiday explained most of the drop.",
            },
            ms: {
              title: "Pemahaman Jelas!",
              summary: "Anda mendapati cuti dua minggu menjelaskan sebahagian besar kemerosotan.",
            },
          },
        },
      },
      {
        nodeId: "da-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Wrong Conclusion" },
          ms: { prompt: "Kesimpulan Salah" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Wrong Conclusion",
              summary: "Check data quality and context before explaining a change.",
            },
            ms: {
              title: "Kesimpulan Salah",
              summary: "Semak kualiti data dan konteks sebelum menerangkan perubahan.",
            },
          },
        },
      },
    ],
  },
];
