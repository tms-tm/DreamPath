import type { ScenarioContent } from "@/content/schemas";

export const CONSTRUCTION_PROJECT_MANAGER_SCENARIOS: ScenarioContent[] = [
  {
    id: "con-case-1",
    careerId: "construction-project-manager",
    startNodeId: "con-case-1-n1",
    i18n: {
      en: {
        title: "Clash on the Data Centre Plan",
        categoryBadge: "Project Coordination · Construction Management",
        description: "The BIM model shows a cooling pipe running straight through a steel beam.",
      },
      ms: {
        title: "Pertembungan Pada Pelan Pusat Data",
        categoryBadge: "Penyelarasan Projek · Pengurusan Pembinaan",
        description: "Model BIM menunjukkan paip penyejuk merentasi terus sebatang rasuk keluli.",
      },
    },
    nodes: [
      {
        nodeId: "con-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "What is the right move?",
            npcName: "Ms. Mei",
            npcRole: "Project Manager",
            npcDialogue: "Installation starts on Monday. How do we handle this clash?",
          },
          ms: {
            prompt: "Apakah tindakan yang betul?",
            npcName: "Puan Mei",
            npcRole: "Pengurus Projek",
            npcDialogue:
              "Pemasangan bermula hari Isnin. Bagaimana kita menangani pertembungan ini?",
          },
        },
        choices: [
          {
            choiceId: "con-case-1-good",
            nextNodeId: "con-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Meet the structural and MEP engineers, agree a new route, update the model, and adjust the schedule",
                explanation:
                  "Fixing clashes in the model is far safer and cheaper than fixing them on site.",
              },
              ms: {
                label:
                  "Bincang dengan jurutera struktur dan MEP, persetujui laluan baharu, kemas kini model, dan laraskan jadual",
                explanation:
                  "Membaiki pertembungan dalam model jauh lebih selamat dan murah berbanding di tapak.",
              },
            },
          },
          {
            choiceId: "con-case-1-bad",
            nextNodeId: "con-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Tell the site team to cut the beam when they get there",
                explanation:
                  "Cutting a structural beam without engineering approval can be dangerous.",
              },
              ms: {
                label: "Suruh pasukan tapak memotong rasuk apabila sampai",
                explanation: "Memotong rasuk struktur tanpa kelulusan jurutera boleh membahayakan.",
              },
            },
          },
        ],
      },
      {
        nodeId: "con-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Clash Solved Early!" },
          ms: { prompt: "Pertembungan Diselesaikan Awal!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Clash Solved Early!",
              summary: "The new pipe route is approved before anyone starts installing.",
            },
            ms: {
              title: "Pertembungan Diselesaikan Awal!",
              summary: "Laluan paip baharu diluluskan sebelum pemasangan bermula.",
            },
          },
        },
      },
      {
        nodeId: "con-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Unsafe Shortcut" },
          ms: { prompt: "Jalan Pintas Berbahaya" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Unsafe Shortcut",
              summary: "Coordinate with engineers before changing any structure.",
            },
            ms: {
              title: "Jalan Pintas Berbahaya",
              summary: "Selaraskan dengan jurutera sebelum mengubah mana-mana struktur.",
            },
          },
        },
      },
    ],
  },
];
