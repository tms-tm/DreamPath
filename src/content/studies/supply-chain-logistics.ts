import type { StudyLessonContent } from "@/content/schemas";

export const SUPPLY_CHAIN_LOGISTICS_STUDIES: StudyLessonContent[] = [
  {
    id: "study-log-1",
    careerId: "supply-chain-logistics",
    readMinutes: 4,
    xpReward: 30,
    skillId: "communication",
    i18n: {
      en: {
        title: "How Goods Reach Your Door",
        sections: [
          {
            heading: "1. The Supply Chain",
            body: [
              "A supply chain links suppliers, factories, warehouses, transport, and shops so that products arrive when customers need them.",
              "Planners track stock and demand. Enterprise Resource Planning (ERP) systems such as SAP help teams share order, inventory, and purchasing records.",
            ],
            keyTerms: [
              {
                term: "Inventory",
                definition: "The goods and materials a business has in stock.",
              },
              {
                term: "Procurement",
                definition: "Finding, buying, and receiving what an organisation needs.",
              },
            ],
          },
        ],
      },
      ms: {
        title: "Bagaimana Barang Sampai ke Pintu Anda",
        sections: [
          {
            heading: "1. Rantaian Bekalan",
            body: [
              "Rantaian bekalan menghubungkan pembekal, kilang, gudang, pengangkutan, dan kedai supaya produk tiba apabila pelanggan memerlukannya.",
              "Perancang menjejak stok dan permintaan. Sistem Perancangan Sumber Perusahaan (ERP) seperti SAP membantu pasukan berkongsi rekod tempahan, inventori, dan pembelian.",
            ],
            keyTerms: [
              {
                term: "Inventori",
                definition: "Barang dan bahan yang disimpan oleh sesebuah perniagaan.",
              },
              {
                term: "Perolehan",
                definition: "Mencari, membeli, dan menerima keperluan organisasi.",
              },
            ],
          },
        ],
      },
    },
  },
];
