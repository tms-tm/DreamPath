import type { StudyLessonContent } from "@/content/schemas";

export const CONSTRUCTION_PROJECT_MANAGER_STUDIES: StudyLessonContent[] = [
  {
    id: "study-con-1",
    careerId: "construction-project-manager",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "Digital Building Models & Safe Sites",
        sections: [
          {
            heading: "1. Plan Before You Build",
            body: [
              "Building Information Modelling (BIM) creates a shared 3D model with details about walls, pipes, and wiring, so teams can spot clashes before work starts.",
              "The Industrialised Building System (IBS) makes parts in controlled conditions and assembles them on site, which can save time and reduce waste. Safety comes first on every site.",
            ],
            keyTerms: [
              {
                term: "BIM",
                definition:
                  "A digital model holding a building's shapes and information, shared by the project team.",
              },
              {
                term: "IBS",
                definition: "A building method that assembles factory-made components on site.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Model Bangunan Digital & Tapak Selamat",
        sections: [
          {
            heading: "1. Rancang Sebelum Membina",
            body: [
              "Pemodelan Maklumat Bangunan (BIM) menghasilkan model 3D dikongsi dengan butiran dinding, paip, dan pendawaian supaya pasukan dapat mengesan pertembungan sebelum kerja bermula.",
              "Sistem Binaan Berindustri (IBS) menghasilkan komponen dalam keadaan terkawal lalu memasangnya di tapak, yang boleh menjimatkan masa dan mengurangkan sisa. Keselamatan diutamakan di setiap tapak.",
            ],
            keyTerms: [
              {
                term: "BIM",
                definition:
                  "Model digital yang mengandungi bentuk dan maklumat bangunan, dikongsi oleh pasukan projek.",
              },
              {
                term: "IBS",
                definition: "Kaedah binaan yang memasang komponen buatan kilang di tapak.",
              },
            ],
          },
        ],
      },
    },
  },
];
