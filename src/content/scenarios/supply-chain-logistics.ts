import type { ScenarioContent } from "@/content/schemas";

export const SUPPLY_CHAIN_LOGISTICS_SCENARIOS: ScenarioContent[] = [
  {
    id: "log-case-1",
    careerId: "supply-chain-logistics",
    startNodeId: "log-case-1-n1",
    i18n: {
      en: {
        title: "Festive Season Stock Rush",
        categoryBadge: "Inventory Planning · Supply Chain & Logistics",
        description: "Orders for festive biscuits are climbing and stock is running low.",
      },
      ms: {
        title: "Kesibukan Stok Musim Perayaan",
        categoryBadge: "Perancangan Inventori · Rantaian Bekalan & Logistik",
        description: "Tempahan biskut perayaan meningkat dan stok semakin berkurangan.",
      },
    },
    nodes: [
      {
        nodeId: "log-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "Choose a plan.",
            npcName: "Mr. Daniel",
            npcRole: "Logistics Manager",
            npcDialogue: "Hari Raya is three weeks away. How should we plan the next order?",
          },
          ms: {
            prompt: "Pilih satu rancangan.",
            npcName: "En. Daniel",
            npcRole: "Pengurus Logistik",
            npcDialogue:
              "Hari Raya tinggal tiga minggu. Bagaimana kita merancang tempahan seterusnya?",
          },
        },
        choices: [
          {
            choiceId: "log-case-1-good",
            nextNodeId: "log-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Check current stock, last year's sales, and supplier lead time, then order with a sensible buffer",
                explanation:
                  "Using demand data and lead time avoids both empty shelves and wasted stock.",
              },
              ms: {
                label:
                  "Semak stok semasa, jualan tahun lalu, dan masa penghantaran pembekal, kemudian tempah dengan stok simpanan munasabah",
                explanation:
                  "Data permintaan dan masa penghantaran mengelakkan rak kosong serta stok terbazir.",
              },
            },
          },
          {
            choiceId: "log-case-1-bad",
            nextNodeId: "log-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Order ten times the usual amount without checking storage or demand",
                explanation: "Over-ordering ties up money, fills the warehouse, and creates waste.",
              },
              ms: {
                label: "Tempah sepuluh kali ganda tanpa menyemak ruang simpanan atau permintaan",
                explanation:
                  "Tempahan berlebihan mengikat wang, memenuhkan gudang, dan menyebabkan pembaziran.",
              },
            },
          },
        ],
      },
      {
        nodeId: "log-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Shelves Stay Stocked!" },
          ms: { prompt: "Rak Sentiasa Berisi!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Shelves Stay Stocked!",
              summary: "The biscuits arrive in time with very little left over.",
            },
            ms: {
              title: "Rak Sentiasa Berisi!",
              summary: "Biskut tiba tepat pada masanya dengan lebihan yang sangat sedikit.",
            },
          },
        },
      },
      {
        nodeId: "log-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Warehouse Overflow" },
          ms: { prompt: "Gudang Melimpah" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Warehouse Overflow",
              summary: "Plan orders from demand, stock levels, and lead time.",
            },
            ms: {
              title: "Gudang Melimpah",
              summary:
                "Rancang tempahan berdasarkan permintaan, paras stok, dan masa penghantaran.",
            },
          },
        },
      },
    ],
  },
];
