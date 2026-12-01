import type { ScenarioContent } from "@/content/schemas";

export const SEMICONDUCTOR_ENGINEER_SCENARIOS: ScenarioContent[] = [
  {
    id: "semi-case-1",
    careerId: "semiconductor-engineer",
    startNodeId: "semi-case-1-n1",
    i18n: {
      en: {
        title: "Trace the Failing Chip Batch",
        categoryBadge: "Process Troubleshooting · Semiconductor & Electrical",
        description:
          "Test results show one production line has far more failed chips this morning.",
      },
      ms: {
        title: "Jejak Kelompok Cip Yang Gagal",
        categoryBadge: "Penyelesaian Masalah Proses · Semikonduktor & Elektrik",
        description:
          "Keputusan ujian menunjukkan satu barisan pengeluaran mempunyai jauh lebih banyak cip gagal pagi ini.",
      },
    },
    nodes: [
      {
        nodeId: "semi-case-1-n1",
        type: "decision",
        i18n: {
          en: {
            prompt: "Choose your approach.",
            npcName: "Mr. Ravi",
            npcRole: "Senior Process Engineer",
            npcDialogue: "Good chips on Line 2 dropped after the shift change. Where do we start?",
          },
          ms: {
            prompt: "Pilih pendekatan anda.",
            npcName: "En. Ravi",
            npcRole: "Jurutera Proses Kanan",
            npcDialogue:
              "Bilangan cip baik di Barisan 2 merosot selepas pertukaran syif. Di mana kita bermula?",
          },
        },
        choices: [
          {
            choiceId: "semi-case-1-good",
            nextNodeId: "semi-case-1-win",
            isCorrect: true,
            skillImpacts: [
              { skillId: "problem-solving", xp: 45, competencyDelta: 10 },
              { skillId: "communication", xp: 35, competencyDelta: 7 },
            ],
            i18n: {
              en: {
                label:
                  "Compare process data before and after the change, then test one likely cause at a time",
                explanation:
                  "Evidence and step-by-step testing find the root cause without creating new faults.",
              },
              ms: {
                label:
                  "Bandingkan data proses sebelum dan selepas pertukaran, kemudian uji satu punca pada satu masa",
                explanation:
                  "Bukti dan ujian berperingkat menemui punca utama tanpa menimbulkan kerosakan baharu.",
              },
            },
          },
          {
            choiceId: "semi-case-1-bad",
            nextNodeId: "semi-case-1-fail",
            isCorrect: false,
            skillImpacts: [{ skillId: "problem-solving", xp: 10, competencyDelta: 1 }],
            i18n: {
              en: {
                label: "Change every machine setting at once and hope it recovers",
                explanation: "Changing everything hides the real cause and can damage more chips.",
              },
              ms: {
                label: "Ubah semua tetapan mesin serentak dan harap ia pulih",
                explanation:
                  "Mengubah semuanya mengaburkan punca sebenar dan boleh merosakkan lebih banyak cip.",
              },
            },
          },
        ],
      },
      {
        nodeId: "semi-case-1-win",
        type: "terminal",
        i18n: {
          en: { prompt: "Root Cause Found!" },
          ms: { prompt: "Punca Utama Ditemui!" },
        },
        terminalOutcome: {
          stars: 3,
          xpReward: 35,
          i18n: {
            en: {
              title: "Root Cause Found!",
              summary: "One incorrect setting was corrected and the line recovered.",
            },
            ms: {
              title: "Punca Utama Ditemui!",
              summary: "Satu tetapan yang salah dibetulkan dan barisan pengeluaran pulih.",
            },
          },
        },
      },
      {
        nodeId: "semi-case-1-fail",
        type: "terminal",
        i18n: {
          en: { prompt: "Cause Still Hidden" },
          ms: { prompt: "Punca Masih Tersembunyi" },
        },
        terminalOutcome: {
          stars: 1,
          xpReward: 10,
          i18n: {
            en: {
              title: "Cause Still Hidden",
              summary: "Troubleshoot with data and change one thing at a time.",
            },
            ms: {
              title: "Punca Masih Tersembunyi",
              summary: "Selesaikan masalah dengan data dan ubah satu perkara pada satu masa.",
            },
          },
        },
      },
    ],
  },
];
