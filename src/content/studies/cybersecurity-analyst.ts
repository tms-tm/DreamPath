import type { StudyLessonContent } from "@/content/schemas";

export const CYBERSECURITY_ANALYST_STUDIES: StudyLessonContent[] = [
  {
    id: "study-cyber-1",
    careerId: "cybersecurity-analyst",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "Strong Logins & Spotting Phishing",
        sections: [
          {
            heading: "1. Protect the Front Door",
            body: [
              "A strong passphrase is long and different for every account. A password manager helps you remember them, and multi-factor authentication adds a second check.",
              "Phishing messages pretend to be someone you trust. Look for urgent threats, strange links, and requests for passwords, then check through an official channel.",
            ],
            keyTerms: [
              {
                term: "Phishing",
                definition: "A fake message that tricks people into giving away information.",
              },
              {
                term: "Multi-Factor Authentication",
                definition:
                  "A login that needs two or more proofs, such as a password and a phone code.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Log Masuk Kukuh & Mengesan Pancingan Data",
        sections: [
          {
            heading: "1. Lindungi Pintu Hadapan",
            body: [
              "Frasa laluan yang kukuh adalah panjang dan berbeza bagi setiap akaun. Pengurus kata laluan membantu anda mengingatinya, dan pengesahan berbilang faktor menambah semakan kedua.",
              "Mesej pancingan data menyamar sebagai pihak yang anda percayai. Perhatikan ancaman mendesak, pautan pelik, dan permintaan kata laluan, kemudian sahkan melalui saluran rasmi.",
            ],
            keyTerms: [
              {
                term: "Pancingan Data",
                definition: "Mesej palsu yang memperdaya orang supaya mendedahkan maklumat.",
              },
              {
                term: "Pengesahan Berbilang Faktor",
                definition:
                  "Log masuk yang memerlukan dua bukti atau lebih, seperti kata laluan dan kod telefon.",
              },
            ],
          },
        ],
      },
    },
  },
];
