import type { ScenarioContent } from "@/content/schemas";

export const ISLAMIC_FINTECH_SPECIALIST_SCENARIOS: ScenarioContent[] = [
  {
    id: "fin-case-1",
    careerId: "islamic-fintech-specialist",
    startNodeId: "fin-case-1-n1",
    i18n: {
      en: {
        title: "Launch a Fair Savings Feature",
        categoryBadge: "Product Review · Islamic Fintech",
        description: "Your team is adding a goal-savings feature to a Shariah-compliant app.",
      },
      ms: {
        title: "Lancarkan Ciri Simpanan yang Adil",
        categoryBadge: "Semakan Produk · Fintech Islam",
        description: "Pasukan anda menambah ciri simpanan bersasaran pada aplikasi patuh Syariah.",
      },
    },
    nodes: [
      {
        nodeId: "fin-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "What should the team do?",
            npcName: "Ms. Zahra",
            npcRole: "Shariah Product Lead",
            npcDialogue: "Marketing wants to promise a guaranteed profit. What do you advise?",
          },
          ms: {
            prompt: "Apakah yang patut dilakukan pasukan?",
            npcName: "Puan Zahra",
            npcRole: "Ketua Produk Syariah",
            npcDialogue:
              "Pasukan pemasaran mahu menjanjikan keuntungan terjamin. Apakah nasihat anda?",
          },
        },
        choices: [
          {
            choiceId: "fin-case-1-good",
            nextNodeId: "fin-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Explain the contract clearly, state that profit is not guaranteed, and get Shariah review before launch",
                explanation:
                  "Honest terms and Shariah review protect customers and keep the product compliant.",
              },
              ms: {
                label:
                  "Terangkan kontrak dengan jelas, nyatakan keuntungan tidak dijamin, dan dapatkan semakan Syariah sebelum pelancaran",
                explanation:
                  "Terma yang jujur dan semakan Syariah melindungi pelanggan serta memastikan produk patuh.",
              },
            },
          },
          {
            choiceId: "fin-case-1-bad",
            nextNodeId: "fin-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Advertise a guaranteed profit and put the conditions in tiny print",
                explanation:
                  "Misleading promises and hidden terms are unfair to customers and break trust.",
              },
              ms: {
                label: "Iklankan keuntungan terjamin dan letakkan syarat dalam tulisan halus",
                explanation:
                  "Janji mengelirukan dan terma tersembunyi tidak adil kepada pelanggan dan merosakkan kepercayaan.",
              },
            },
          },
        ],
      },
      {
        nodeId: "fin-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Fair Launch!" },
          ms: { prompt: "Pelancaran yang Adil!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Fair Launch!",
              summary: "Customers understand the product and the review is passed.",
            },
            ms: {
              title: "Pelancaran yang Adil!",
              summary: "Pelanggan memahami produk dan semakan diluluskan.",
            },
          },
        },
      },
      {
        nodeId: "fin-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Trust Broken" },
          ms: { prompt: "Kepercayaan Terjejas" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Trust Broken",
              summary: "Be transparent and complete the compliance review first.",
            },
            ms: {
              title: "Kepercayaan Terjejas",
              summary: "Bersikap telus dan selesaikan semakan pematuhan dahulu.",
            },
          },
        },
      },
    ],
  },
];
