import type { StudyLessonContent } from "@/content/schemas";

export const HEALTHCARE_NURSING_STUDIES: StudyLessonContent[] = [
  {
    id: "study-nurse-1",
    careerId: "healthcare-nursing",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "Vital Signs: The Body's Early Warnings",
        sections: [
          {
            heading: "1. What Nurses Measure",
            body: [
              "Nurses regularly check temperature, pulse, breathing rate, blood pressure, and oxygen level. A change from the patient's usual readings can be an early warning.",
              "Nurses record each reading accurately and tell senior staff quickly when something looks unsafe.",
            ],
            keyTerms: [
              {
                term: "Vital Signs",
                definition:
                  "Basic body measurements such as temperature, pulse, breathing rate, and blood pressure.",
              },
              { term: "Pulse", definition: "The number of heartbeats felt in one minute." },
            ],
          },
        ],
      },
      ms: {
        title: "Tanda Vital: Amaran Awal Badan",
        sections: [
          {
            heading: "1. Perkara yang Diukur Jururawat",
            body: [
              "Jururawat kerap memeriksa suhu, nadi, kadar pernafasan, tekanan darah, dan paras oksigen. Perubahan daripada bacaan biasa pesakit boleh menjadi amaran awal.",
              "Jururawat merekod setiap bacaan dengan tepat dan segera memaklumkan kakitangan kanan apabila sesuatu kelihatan tidak selamat.",
            ],
            keyTerms: [
              {
                term: "Tanda Vital",
                definition:
                  "Ukuran asas badan seperti suhu, nadi, kadar pernafasan, dan tekanan darah.",
              },
              {
                term: "Nadi",
                definition: "Bilangan denyutan jantung yang dirasai dalam satu minit.",
              },
            ],
          },
        ],
      },
    },
  },
  {
    id: "study-nurse-2",
    careerId: "healthcare-nursing",
    readMinutes: 4,
    xpReward: 30,
    skillId: "communication",
    i18n: {
      en: {
        title: "Hand Hygiene & Digital Health Records",
        sections: [
          {
            heading: "1. Protect Patients and Their Privacy",
            body: [
              "Cleaning your hands before and after touching a patient is one of the simplest ways to stop infections spreading.",
              "Electronic health records help the care team share accurate information. Nurses keep them private and open only the records they need for their work.",
            ],
            keyTerms: [
              {
                term: "Infection Control",
                definition: "Steps that stop germs passing between people.",
              },
              {
                term: "EHR",
                definition:
                  "Electronic Health Record: a patient's medical information stored digitally.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Kebersihan Tangan & Rekod Kesihatan Digital",
        sections: [
          {
            heading: "1. Lindungi Pesakit dan Privasi Mereka",
            body: [
              "Membersihkan tangan sebelum dan selepas menyentuh pesakit ialah antara cara paling mudah untuk menghalang jangkitan merebak.",
              "Rekod kesihatan elektronik membantu pasukan rawatan berkongsi maklumat yang tepat. Jururawat menjaga kerahsiaannya dan hanya membuka rekod yang diperlukan untuk tugas mereka.",
            ],
            keyTerms: [
              {
                term: "Kawalan Jangkitan",
                definition: "Langkah yang menghalang kuman berpindah antara manusia.",
              },
              {
                term: "EHR",
                definition:
                  "Rekod Kesihatan Elektronik: maklumat perubatan pesakit yang disimpan secara digital.",
              },
            ],
          },
        ],
      },
    },
  },
];
