import type { StudyLessonContent } from "@/content/schemas";

export const AI_DATA_SCIENTIST_STUDIES: StudyLessonContent[] = [
  {
    id: "study-ai-1",
    careerId: "ai-data-scientist",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "How Machines Learn From Examples",
        sections: [
          {
            heading: "1. Patterns, Not Magic",
            body: [
              "A machine learning model studies many labelled examples, such as fruit photos tagged 'ripe' or 'unripe', and learns patterns that separate them.",
              "The model is then tested on examples it has never seen. Good results on new data matter more than perfect results on practice data.",
            ],
            keyTerms: [
              { term: "Training Data", definition: "Examples a model learns from." },
              {
                term: "Model",
                definition: "A set of learned rules that turns input into a prediction.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Bagaimana Mesin Belajar Daripada Contoh",
        sections: [
          {
            heading: "1. Corak, Bukan Silap Mata",
            body: [
              "Model pembelajaran mesin mengkaji banyak contoh berlabel, seperti foto buah yang ditanda 'masak' atau 'belum masak', lalu mempelajari corak yang membezakannya.",
              "Model itu kemudian diuji dengan contoh yang belum pernah dilihat. Keputusan baik pada data baharu lebih penting daripada keputusan sempurna pada data latihan.",
            ],
            keyTerms: [
              { term: "Data Latihan", definition: "Contoh yang digunakan model untuk belajar." },
              {
                term: "Model",
                definition: "Set peraturan yang dipelajari untuk menukar input kepada ramalan.",
              },
            ],
          },
        ],
      },
    },
  },
  {
    id: "study-ai-2",
    careerId: "ai-data-scientist",
    readMinutes: 4,
    xpReward: 30,
    skillId: "communication",
    i18n: {
      en: {
        title: "Clean Data & Fair AI",
        sections: [
          {
            heading: "1. Check Before You Trust",
            body: [
              "Data often has missing values, typos, or duplicates. Data scientists clean it before analysing it, so the results are not misleading.",
              "If a dataset leaves out some groups, the model may treat them unfairly. Good scientists explain what their data covers and what it does not.",
            ],
            keyTerms: [
              {
                term: "Bias",
                definition: "A skew that makes results unfair or wrong for some groups.",
              },
              {
                term: "SQL",
                definition: "A language for asking databases for the data you need.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Data Bersih & AI yang Adil",
        sections: [
          {
            heading: "1. Semak Sebelum Percaya",
            body: [
              "Data selalunya mempunyai nilai yang hilang, salah taip, atau pendua. Saintis data membersihkannya sebelum dianalisis supaya keputusan tidak mengelirukan.",
              "Jika set data mengetepikan sesetengah kumpulan, model mungkin melayan mereka secara tidak adil. Saintis yang baik menerangkan apa yang diliputi oleh data dan apa yang tidak.",
            ],
            keyTerms: [
              {
                term: "Berat Sebelah (Bias)",
                definition:
                  "Kecondongan yang menjadikan keputusan tidak adil atau salah bagi sesetengah kumpulan.",
              },
              {
                term: "SQL",
                definition: "Bahasa untuk meminta data yang diperlukan daripada pangkalan data.",
              },
            ],
          },
        ],
      },
    },
  },
];
