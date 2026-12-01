import type { ScenarioContent } from "@/content/schemas";

export const GREEN_ENERGY_ENGINEER_SCENARIOS: ScenarioContent[] = [
  {
    id: "green-case-1",
    careerId: "green-energy-engineer",
    startNodeId: "green-case-1-n1",
    i18n: {
      en: {
        title: "Solar Plan for the School Hall",
        categoryBadge: "Solar Design · Green Technology",
        description: "Your school wants solar panels to cut its electricity bill.",
      },
      ms: {
        title: "Rancangan Solar Dewan Sekolah",
        categoryBadge: "Reka Bentuk Solar · Teknologi Hijau",
        description: "Sekolah anda mahu memasang panel solar untuk mengurangkan bil elektrik.",
      },
    },
    nodes: [
      {
        nodeId: "green-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "Pick the first step.",
            npcName: "Ir. Kumar",
            npcRole: "Renewable Energy Engineer",
            npcDialogue: "The principal hopes to install panels soon. What do we do first?",
          },
          ms: {
            prompt: "Pilih langkah pertama.",
            npcName: "Ir. Kumar",
            npcRole: "Jurutera Tenaga Boleh Baharu",
            npcDialogue:
              "Pengetua berharap panel dapat dipasang segera. Apakah langkah pertama kita?",
          },
        },
        choices: [
          {
            choiceId: "green-case-1-bad",
            nextNodeId: "green-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Buy the largest system available and fit it wherever there is space",
                explanation:
                  "Skipping checks can overload the roof, waste money, and produce less power.",
              },
              ms: {
                label: "Beli sistem paling besar dan pasang di mana-mana ruang kosong",
                explanation:
                  "Melangkau semakan boleh membebankan bumbung, membazir, dan menghasilkan kurang tenaga.",
              },
            },
          },
          {
            choiceId: "green-case-1-good",
            nextNodeId: "green-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Survey roof strength and shade, and study the electricity bills before sizing the system",
                explanation:
                  "A site survey and usage data give a safe design that fits real needs.",
              },
              ms: {
                label:
                  "Tinjau kekuatan dan teduhan bumbung, serta kaji bil elektrik sebelum menentukan saiz sistem",
                explanation:
                  "Tinjauan tapak dan data penggunaan menghasilkan reka bentuk selamat yang memenuhi keperluan.",
              },
            },
          },
        ],
      },
      {
        nodeId: "green-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Bright, Safe Design!" },
          ms: { prompt: "Reka Bentuk Cerah & Selamat!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Bright, Safe Design!",
              summary: "The system fits the roof and matches the school's electricity use.",
            },
            ms: {
              title: "Reka Bentuk Cerah & Selamat!",
              summary:
                "Sistem sesuai dengan bumbung dan sepadan dengan penggunaan elektrik sekolah.",
            },
          },
        },
      },
      {
        nodeId: "green-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Poorly Sized System" },
          ms: { prompt: "Saiz Sistem Tidak Sesuai" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Poorly Sized System",
              summary: "Survey the site and check energy use before buying equipment.",
            },
            ms: {
              title: "Saiz Sistem Tidak Sesuai",
              summary: "Tinjau tapak dan semak penggunaan tenaga sebelum membeli peralatan.",
            },
          },
        },
      },
    ],
  },
];
