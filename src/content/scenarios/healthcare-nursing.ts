import type { ScenarioContent } from "@/content/schemas";

export const HEALTHCARE_NURSING_SCENARIOS: ScenarioContent[] = [
  {
    id: "nurse-case-1",
    careerId: "healthcare-nursing",
    startNodeId: "nurse-case-1-n1",
    i18n: {
      en: {
        title: "The Feverish Patient",
        categoryBadge: "Clinical Care · Healthcare & Nursing",
        description: "A ward patient looks flushed and says they feel much worse than an hour ago.",
      },
      ms: {
        title: "Pesakit Yang Demam",
        categoryBadge: "Penjagaan Klinikal · Kesihatan & Kejururawatan",
        description:
          "Seorang pesakit wad kelihatan kemerahan dan berkata keadaannya jauh lebih teruk berbanding sejam lalu.",
      },
    },
    nodes: [
      {
        nodeId: "nurse-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "Choose your first action.",
            npcName: "Sister Aminah",
            npcRole: "Ward Sister",
            npcDialogue: "Our patient in bed 4 does not look right. What will you do?",
          },
          ms: {
            prompt: "Pilih tindakan pertama anda.",
            npcName: "Sister Aminah",
            npcRole: "Ketua Jururawat Wad",
            npcDialogue: "Pesakit di katil 4 kelihatan tidak sihat. Apakah yang akan anda lakukan?",
          },
        },
        choices: [
          {
            choiceId: "nurse-case-1-good",
            nextNodeId: "nurse-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Check vital signs, record them, and report the change to the ward sister right away",
                explanation:
                  "Fresh readings and early reporting let the team act before the patient gets worse.",
              },
              ms: {
                label:
                  "Periksa tanda vital, rekodkan, dan segera laporkan perubahan kepada ketua jururawat",
                explanation:
                  "Bacaan terkini dan laporan awal membolehkan pasukan bertindak sebelum keadaan bertambah teruk.",
              },
            },
          },
          {
            choiceId: "nurse-case-1-bad",
            nextNodeId: "nurse-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Wait for the next scheduled round in four hours",
                explanation:
                  "A sudden change needs checking now; delay can put the patient at risk.",
              },
              ms: {
                label: "Tunggu rondaan berjadual seterusnya dalam empat jam",
                explanation:
                  "Perubahan mendadak perlu diperiksa segera; kelewatan boleh membahayakan pesakit.",
              },
            },
          },
        ],
      },
      {
        nodeId: "nurse-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Warning Caught Early!" },
          ms: { prompt: "Amaran Dikesan Awal!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Warning Caught Early!",
              summary: "Your quick checks helped the team start care in time.",
            },
            ms: {
              title: "Amaran Dikesan Awal!",
              summary:
                "Pemeriksaan pantas anda membantu pasukan memulakan rawatan tepat pada masanya.",
            },
          },
        },
      },
      {
        nodeId: "nurse-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Delayed Response" },
          ms: { prompt: "Tindak Balas Lewat" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Delayed Response",
              summary: "When a patient changes suddenly, check and report straight away.",
            },
            ms: {
              title: "Tindak Balas Lewat",
              summary: "Apabila keadaan pesakit berubah mendadak, periksa dan laporkan segera.",
            },
          },
        },
      },
    ],
  },
  {
    id: "nurse-case-2",
    careerId: "healthcare-nursing",
    startNodeId: "nurse-case-2-n1",
    i18n: {
      en: {
        title: "Calm the Worried Family",
        categoryBadge: "Communication & Privacy · Healthcare & Nursing",
        description: "An anxious relative asks you for a patient's test results.",
      },
      ms: {
        title: "Tenangkan Keluarga Yang Risau",
        categoryBadge: "Komunikasi & Privasi · Kesihatan & Kejururawatan",
        description: "Seorang saudara yang cemas meminta keputusan ujian pesakit daripada anda.",
      },
    },
    nodes: [
      {
        nodeId: "nurse-case-2-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "Which response is both kind and safe?",
            npcName: "Sister Aminah",
            npcRole: "Ward Sister",
            npcDialogue: "They are worried and asking about the results. How do you respond?",
          },
          ms: {
            prompt: "Respons manakah yang mesra dan selamat?",
            npcName: "Sister Aminah",
            npcRole: "Ketua Jururawat Wad",
            npcDialogue:
              "Mereka risau dan bertanya tentang keputusan ujian. Bagaimana anda bertindak balas?",
          },
        },
        choices: [
          {
            choiceId: "nurse-case-2-bad",
            nextNodeId: "nurse-case-2-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Show them the whole record on your screen to calm them quickly",
                explanation:
                  "Records are private. Sharing without permission breaks trust and the rules.",
              },
              ms: {
                label: "Tunjukkan keseluruhan rekod pada skrin supaya mereka cepat tenang",
                explanation:
                  "Rekod adalah sulit. Berkongsi tanpa kebenaran merosakkan kepercayaan dan melanggar peraturan.",
              },
            },
          },
          {
            choiceId: "nurse-case-2-good",
            nextNodeId: "nurse-case-2-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Listen calmly, confirm what the patient allows to be shared, and ask the nurse in charge to explain",
                explanation:
                  "Kind listening plus a privacy check builds trust and protects the patient.",
              },
              ms: {
                label:
                  "Dengar dengan tenang, pastikan apa yang pesakit benarkan dikongsi, dan minta jururawat bertugas menerangkan",
                explanation:
                  "Mendengar dengan mesra serta menyemak privasi membina kepercayaan dan melindungi pesakit.",
              },
            },
          },
        ],
      },
      {
        nodeId: "nurse-case-2-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Trust Protected!" },
          ms: { prompt: "Kepercayaan Terpelihara!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Trust Protected!",
              summary: "The family feels heard and the patient's privacy is respected.",
            },
            ms: {
              title: "Kepercayaan Terpelihara!",
              summary: "Keluarga berasa didengari dan privasi pesakit dihormati.",
            },
          },
        },
      },
      {
        nodeId: "nurse-case-2-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Privacy Breached" },
          ms: { prompt: "Privasi Terjejas" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Privacy Breached",
              summary: "Comfort families while sharing information only with permission.",
            },
            ms: {
              title: "Privasi Terjejas",
              summary: "Tenangkan keluarga dan kongsi maklumat hanya dengan kebenaran.",
            },
          },
        },
      },
    ],
  },
];
