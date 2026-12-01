import type { ScenarioContent } from "@/content/schemas";

export const CYBERSECURITY_ANALYST_SCENARIOS: ScenarioContent[] = [
  {
    id: "cyber-case-1",
    careerId: "cybersecurity-analyst",
    startNodeId: "cyber-case-1-n1",
    i18n: {
      en: {
        title: "The 3 a.m. Login Alert",
        categoryBadge: "Incident Response · Cybersecurity",
        description: "Your school club account shows a login from an unfamiliar place at 3 a.m.",
      },
      ms: {
        title: "Amaran Log Masuk Pukul 3 Pagi",
        categoryBadge: "Tindak Balas Insiden · Keselamatan Siber",
        description:
          "Akaun kelab sekolah anda menunjukkan log masuk dari tempat asing pada pukul 3 pagi.",
      },
    },
    nodes: [
      {
        nodeId: "cyber-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "How do you respond?",
            npcName: "Ms. Farah",
            npcRole: "Security Analyst",
            npcDialogue: "None of our members made that sign-in. What is your first move?",
          },
          ms: {
            prompt: "Bagaimana anda bertindak?",
            npcName: "Cik Farah",
            npcRole: "Penganalisis Keselamatan",
            npcDialogue: "Tiada ahli kita membuat log masuk itu. Apakah langkah pertama anda?",
          },
        },
        choices: [
          {
            choiceId: "cyber-case-1-bad",
            nextNodeId: "cyber-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Delete the alert and wait to see if it happens again",
                explanation: "Ignoring the alert gives an intruder more time to cause harm.",
              },
              ms: {
                label: "Padam amaran dan tunggu sama ada ia berulang",
                explanation:
                  "Mengabaikan amaran memberi penceroboh lebih masa untuk menimbulkan kerosakan.",
              },
            },
          },
          {
            choiceId: "cyber-case-1-good",
            nextNodeId: "cyber-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Sign out other sessions, reset the password, turn on MFA, and report what happened",
                explanation:
                  "Containing access quickly and reporting it protects the account and helps others learn.",
              },
              ms: {
                label:
                  "Log keluar sesi lain, tetapkan semula kata laluan, aktifkan MFA, dan laporkan kejadian",
                explanation:
                  "Menyekat akses dengan cepat dan melaporkannya melindungi akaun serta membantu orang lain belajar.",
              },
            },
          },
        ],
      },
      {
        nodeId: "cyber-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Account Secured!" },
          ms: { prompt: "Akaun Diselamatkan!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Account Secured!",
              summary: "The intruder is locked out and the club knows what to watch for.",
            },
            ms: {
              title: "Akaun Diselamatkan!",
              summary: "Penceroboh disekat dan kelab tahu perkara yang perlu diperhatikan.",
            },
          },
        },
      },
      {
        nodeId: "cyber-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Intruder Still Inside" },
          ms: { prompt: "Penceroboh Masih Ada" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Intruder Still Inside",
              summary: "Act on alerts quickly: contain, reset, and report.",
            },
            ms: {
              title: "Penceroboh Masih Ada",
              summary: "Bertindak pantas pada amaran: sekat, tetapkan semula, dan laporkan.",
            },
          },
        },
      },
    ],
  },
];
