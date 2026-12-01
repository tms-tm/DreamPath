import type { StudyLessonContent } from "@/content/schemas";

export const DATA_ANALYTICS_BI_STUDIES: StudyLessonContent[] = [
  {
    id: "study-da-1",
    careerId: "data-analytics-bi",
    readMinutes: 4,
    xpReward: 30,
    skillId: "problem-solving",
    i18n: {
      en: {
        title: "From Spreadsheet to Insight",
        sections: [
          {
            heading: "1. Ask, Check, Show",
            body: [
              "Analysts begin with a clear question, collect the relevant data, and check it for errors before calculating anything.",
              "They use tools such as Excel, SQL, and Power BI to summarise results, then explain in plain words what a chart means and what to do next.",
            ],
            keyTerms: [
              {
                term: "Dashboard",
                definition: "A screen that shows key figures and charts together.",
              },
              {
                term: "Mean",
                definition: "The total of the values divided by how many values there are.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Daripada Hamparan Elektronik kepada Pemahaman",
        sections: [
          {
            heading: "1. Tanya, Semak, Tunjuk",
            body: [
              "Penganalisis bermula dengan soalan yang jelas, mengumpul data berkaitan, dan menyemak ralat sebelum membuat sebarang pengiraan.",
              "Mereka menggunakan alat seperti Excel, SQL, dan Power BI untuk meringkaskan keputusan, kemudian menerangkan dengan bahasa mudah maksud carta dan tindakan seterusnya.",
            ],
            keyTerms: [
              {
                term: "Papan Pemuka",
                definition: "Skrin yang memaparkan angka utama dan carta bersama-sama.",
              },
              { term: "Min", definition: "Jumlah nilai dibahagi dengan bilangan nilai." },
            ],
          },
        ],
      },
    },
  },
];
