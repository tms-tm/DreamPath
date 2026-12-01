import type { StudyLessonContent } from "@/content/schemas";

export const ISLAMIC_FINTECH_SPECIALIST_STUDIES: StudyLessonContent[] = [
  {
    id: "study-fin-1",
    careerId: "islamic-fintech-specialist",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "Islamic Finance Meets Technology",
        sections: [
          {
            heading: "1. Clear Rules, Shared Responsibility",
            body: [
              "Islamic finance follows Shariah principles. It avoids riba (interest) and excessive uncertainty, and links money to real assets, trade, or shared risk.",
              "Fintech brings these services to phones through digital banks, e-wallets, and online platforms. In Malaysia, regulators such as Bank Negara Malaysia (BNM) supervise financial services.",
            ],
            keyTerms: [
              {
                term: "Riba",
                definition: "Interest or unjust gain on a loan, which Islamic finance prohibits.",
              },
              {
                term: "Sukuk",
                definition:
                  "Shariah-compliant investment certificates linked to assets or projects.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Kewangan Islam Bertemu Teknologi",
        sections: [
          {
            heading: "1. Peraturan Jelas, Tanggungjawab Dikongsi",
            body: [
              "Kewangan Islam mengikut prinsip Syariah. Ia mengelakkan riba dan ketidakpastian berlebihan, serta mengaitkan wang dengan aset sebenar, perdagangan, atau perkongsian risiko.",
              "Fintech membawa perkhidmatan ini ke telefon melalui bank digital, e-dompet, dan platform dalam talian. Di Malaysia, pengawal selia seperti Bank Negara Malaysia (BNM) menyelia perkhidmatan kewangan.",
            ],
            keyTerms: [
              {
                term: "Riba",
                definition:
                  "Faedah atau keuntungan tidak adil atas pinjaman, yang dilarang dalam kewangan Islam.",
              },
              {
                term: "Sukuk",
                definition: "Sijil pelaburan patuh Syariah yang dikaitkan dengan aset atau projek.",
              },
            ],
          },
        ],
      },
    },
  },
];
