import type { CareerContent } from "@/content/schemas";

// Researched 2026–2027 Malaysian dataset. Salary figures are estimates in RM per month.
const SOURCE_EN = "Edstellar / JobStreet MY / BNM / MOH / PIKOM 2025–2026 (Estimated)";
const SOURCE_MS = "Edstellar / JobStreet MY / BNM / MOH / PIKOM 2025–2026 (Anggaran)";

export const CAREERS: CareerContent[] = [
  {
    id: "semiconductor-engineer",
    family: "engineering",
    icon: "Cpu",
    baseSalary: 4500,
    salaryRange: { entry: [3500, 5500], mid: [6500, 9500], senior: [10500, 16000] },
    coreSkills: ["problem-solving", "communication"],
    i18n: {
      en: {
        title: "Semiconductor & Electrical Engineering",
        subtitle: "Design and make the chips inside phones, cars, and computers",
        description:
          "Design circuits, run chip manufacturing processes, and track down faults so electronic devices work reliably.",
        marketDemand: "High demand",
        growthTrend:
          "Strongly upward. Malaysia has about 90,000 chip engineers and needs 60,000 more under the National Semiconductor Strategy (RM25 billion fiscal support).",
        topSkills: [
          "Process & manufacturing knowledge",
          "Analytical troubleshooting",
          "IC design tools",
        ],
        spmSubjects: ["Physics", "Additional Mathematics", "Chemistry"],
        preUPaths: ["Matrikulasi", "Asasi", "STPM"],
        degreePathway: "Bachelor's in Electrical & Electronic Engineering",
        uniExamples: ["UM", "USM", "UTM", "UKM", "UniMAP"],
        salaryRange: "RM 3,500 – RM 5,500/mo",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Kejuruteraan Semikonduktor & Elektrik",
        subtitle: "Reka dan hasilkan cip dalam telefon, kereta, dan komputer",
        description:
          "Reka litar, kendalikan proses pembuatan cip, dan kesan kerosakan supaya peranti elektronik berfungsi dengan baik.",
        marketDemand: "Permintaan tinggi",
        growthTrend:
          "Meningkat dengan kukuh. Malaysia mempunyai kira-kira 90,000 jurutera cip dan memerlukan 60,000 lagi di bawah Strategi Semikonduktor Nasional (sokongan fiskal RM25 bilion).",
        topSkills: [
          "Pengetahuan proses & pembuatan",
          "Penyelesaian masalah secara analitik",
          "Perisian reka bentuk litar bersepadu (IC)",
        ],
        spmSubjects: ["Fizik", "Matematik Tambahan", "Kimia"],
        preUPaths: ["Matrikulasi", "Asasi", "STPM"],
        degreePathway: "Sarjana Muda Kejuruteraan Elektrik & Elektronik",
        uniExamples: ["UM", "USM", "UTM", "UKM", "UniMAP"],
        salaryRange: "RM 3,500 – RM 5,500/bln",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "ai-data-scientist",
    family: "technology",
    icon: "BrainCircuit",
    baseSalary: 4800,
    salaryRange: { entry: [4000, 6000], mid: [7000, 11000], senior: [12000, 18000] },
    coreSkills: ["problem-solving", "communication"],
    i18n: {
      en: {
        title: "Artificial Intelligence & Data Scientist",
        subtitle: "Teach computers to find patterns and make useful predictions",
        description:
          "Collect and clean data, build machine learning models, and check that AI systems are accurate and fair.",
        marketDemand: "High demand",
        growthTrend:
          "Strongly upward. There is a shortage of 500,000+ AI-skilled workers; the National AI Office and National AI Action Plan 2026–2030 target 30,000 AI professionals by 2030.",
        topSkills: [
          "Python (or R) programming",
          "SQL & data handling",
          "Statistics & machine learning",
        ],
        spmSubjects: ["Additional Mathematics", "Mathematics", "Computer Science or Physics"],
        preUPaths: ["Matrikulasi", "Asasi", "STPM"],
        degreePathway: "Bachelor's in Computer Science, Statistics, Mathematics, or Data Science",
        uniExamples: ["UM", "UKM", "UTM", "USM", "APU"],
        salaryRange: "RM 4,000 – RM 6,000/mo",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Saintis Kecerdasan Buatan (AI) & Data",
        subtitle: "Latih komputer mencari corak dan membuat ramalan yang berguna",
        description:
          "Kumpul dan bersihkan data, bina model pembelajaran mesin, dan semak bahawa sistem AI tepat serta adil.",
        marketDemand: "Permintaan tinggi",
        growthTrend:
          "Meningkat dengan kukuh. Terdapat kekurangan lebih 500,000 pekerja mahir AI; Pejabat AI Nasional dan Pelan Tindakan AI Nasional 2026–2030 menyasarkan 30,000 profesional AI menjelang 2030.",
        topSkills: [
          "Pengaturcaraan Python (atau R)",
          "SQL & pengurusan data",
          "Statistik & pembelajaran mesin",
        ],
        spmSubjects: ["Matematik Tambahan", "Matematik", "Sains Komputer atau Fizik"],
        preUPaths: ["Matrikulasi", "Asasi", "STPM"],
        degreePathway: "Sarjana Muda Sains Komputer, Statistik, Matematik, atau Sains Data",
        uniExamples: ["UM", "UKM", "UTM", "USM", "APU"],
        salaryRange: "RM 4,000 – RM 6,000/bln",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "cybersecurity-analyst",
    family: "technology",
    icon: "ShieldCheck",
    baseSalary: 3800,
    salaryRange: { entry: [3000, 4000], mid: [6000, 9000], senior: [10000, 15000] },
    coreSkills: ["problem-solving", "communication"],
    i18n: {
      en: {
        title: "Cybersecurity",
        subtitle: "Protect networks, accounts, and data from online attacks",
        description:
          "Watch for suspicious activity, respond to security incidents, and help people stay safe online.",
        marketDemand: "High demand",
        growthTrend:
          "Strongly upward. 16,765 personnel in 2024 against 28,068 needed in 2026, driven by cloud, AI adoption, and critical infrastructure protection.",
        topSkills: [
          "Network & system security",
          "Threat detection & incident response",
          "Programming & analytical problem-solving",
        ],
        spmSubjects: ["Mathematics", "Additional Mathematics", "Computer Science"],
        preUPaths: [
          "Matrikulasi (Science)",
          "STPM (Science/ICT)",
          "Foundation in IT",
          "Diploma in Computer Science",
        ],
        degreePathway:
          "Bachelor's in Cybersecurity, Computer Science, Information Technology, Information Security, or Computer Engineering",
        uniExamples: ["UTeM", "USIM", "UKM", "APU", "MMU"],
        salaryRange: "RM 3,000 – RM 4,000/mo (up to RM 5,000 for a Security Analyst)",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Keselamatan Siber",
        subtitle: "Lindungi rangkaian, akaun, dan data daripada serangan dalam talian",
        description:
          "Pantau aktiviti mencurigakan, bertindak balas terhadap insiden keselamatan, dan bantu orang ramai kekal selamat dalam talian.",
        marketDemand: "Permintaan tinggi",
        growthTrend:
          "Meningkat dengan kukuh. 16,765 tenaga kerja pada 2024 berbanding 28,068 yang diperlukan pada 2026, didorong oleh pengkomputeran awan, penggunaan AI, dan perlindungan infrastruktur kritikal.",
        topSkills: [
          "Keselamatan rangkaian & sistem",
          "Pengesanan ancaman & tindak balas insiden",
          "Pengaturcaraan & penyelesaian masalah analitik",
        ],
        spmSubjects: ["Matematik", "Matematik Tambahan", "Sains Komputer"],
        preUPaths: [
          "Matrikulasi (Sains)",
          "STPM (Sains/ICT)",
          "Asasi IT",
          "Diploma Sains Komputer",
        ],
        degreePathway:
          "Sarjana Muda Keselamatan Siber, Sains Komputer, Teknologi Maklumat, Keselamatan Maklumat, atau Kejuruteraan Komputer",
        uniExamples: ["UTeM", "USIM", "UKM", "APU", "MMU"],
        salaryRange: "RM 3,000 – RM 4,000/bln (sehingga RM 5,000 bagi Penganalisis Keselamatan)",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "software-cloud-engineer",
    family: "technology",
    icon: "Cloud",
    baseSalary: 4200,
    salaryRange: { entry: [3500, 5000], mid: [6500, 10000], senior: [11000, 16000] },
    coreSkills: ["problem-solving", "javascript", "html-css", "accessibility"],
    i18n: {
      en: {
        title: "Software Development & Cloud Computing",
        subtitle: "Build apps and websites and keep them running in the cloud",
        description:
          "Write code, fix software bugs, and deploy apps on cloud platforms so people can use them safely anywhere.",
        marketDemand: "High demand",
        growthTrend:
          "Expanding. RM425.7 billion in approved digital investments (2021–2025) across data centres, cloud computing, and hosting.",
        topSkills: [
          "Programming & software development",
          "Cloud platforms & infrastructure",
          "DevOps & deployment",
        ],
        spmSubjects: ["Mathematics", "Additional Mathematics", "Physics", "Computer Science"],
        preUPaths: [
          "Matrikulasi (Science)",
          "STPM (Science/ICT)",
          "Foundation in IT",
          "Diploma in Computer Science",
        ],
        degreePathway:
          "Bachelor's in Computer Science, Software Engineering, Information Technology, Information Systems, or Cloud Computing",
        uniExamples: ["UM", "UTM", "UPM", "MMU", "APU"],
        salaryRange: "RM 3,500 – RM 5,000/mo",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Pembangunan Perisian & Pengkomputeran Awan",
        subtitle: "Bina aplikasi dan laman web serta pastikan ia berjalan di awan",
        description:
          "Tulis kod, baiki pepijat perisian, dan lancarkan aplikasi pada platform awan supaya boleh digunakan dengan selamat di mana-mana.",
        marketDemand: "Permintaan tinggi",
        growthTrend:
          "Berkembang. Pelaburan digital diluluskan bernilai RM425.7 bilion (2021–2025) merangkumi pusat data, pengkomputeran awan, dan pengehosan.",
        topSkills: [
          "Pengaturcaraan & pembangunan perisian",
          "Platform & infrastruktur awan",
          "DevOps & pelancaran sistem",
        ],
        spmSubjects: ["Matematik", "Matematik Tambahan", "Fizik", "Sains Komputer"],
        preUPaths: [
          "Matrikulasi (Sains)",
          "STPM (Sains/ICT)",
          "Asasi IT",
          "Diploma Sains Komputer",
        ],
        degreePathway:
          "Sarjana Muda Sains Komputer, Kejuruteraan Perisian, Teknologi Maklumat, Sistem Maklumat, atau Pengkomputeran Awan",
        uniExamples: ["UM", "UTM", "UPM", "MMU", "APU"],
        salaryRange: "RM 3,500 – RM 5,000/bln",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "healthcare-nursing",
    family: "healthcare",
    icon: "HeartPulse",
    baseSalary: 2800,
    salaryRange: { entry: [2000, 3500], mid: [4000, 6000], senior: [6500, 9500] },
    coreSkills: ["communication", "problem-solving", "accessibility"],
    i18n: {
      en: {
        title: "Healthcare & Nursing",
        subtitle: "Care for patients, spot warning signs, and support recovery",
        description:
          "Monitor vital signs, give safe patient care with the medical team, respond to emergencies, and keep accurate health records.",
        marketDemand: "Critical shortage",
        growthTrend:
          "Rapid expansion. About 17.5% vacancy rate at the Ministry of Health (about 14,800 vacant posts) and a projected nurse shortage of about 60% by 2030, with 4 new training institutes and scholarships.",
        topSkills: [
          "Clinical patient care & assessment",
          "Critical care & emergency response",
          "Digital health systems & EHR",
        ],
        spmSubjects: ["Biology", "Chemistry", "Mathematics", "English"],
        preUPaths: [
          "Diploma entry after SPM",
          "Matrikulasi (Science)",
          "Asasi Sains",
          "STPM (Science)",
        ],
        degreePathway:
          "Diploma in Nursing (3 years) or Bachelor of Nursing Science (4 years), then the mandatory Malaysian Nursing Board (LJM) exam",
        uniExamples: ["UM", "UKM", "UiTM", "IMU", "MAHSA"],
        salaryRange:
          "RM 2,000 – RM 3,500/mo in private hospitals (public Grade U29: RM 1,800 – RM 2,500 basic, about RM 2,500 – RM 3,000 with allowances)",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Penjagaan Kesihatan & Kejururawatan",
        subtitle: "Rawat pesakit, kesan tanda amaran, dan bantu pemulihan",
        description:
          "Pantau tanda vital, beri penjagaan pesakit yang selamat bersama pasukan perubatan, bertindak dalam kecemasan, dan simpan rekod kesihatan yang tepat.",
        marketDemand: "Kekurangan kritikal",
        growthTrend:
          "Berkembang pesat. Kadar kekosongan kira-kira 17.5% di Kementerian Kesihatan (kira-kira 14,800 jawatan kosong) dan unjuran kekurangan jururawat kira-kira 60% menjelang 2030, dengan 4 institut latihan baharu serta biasiswa.",
        topSkills: [
          "Penjagaan & penilaian klinikal pesakit",
          "Rawatan kritikal & tindak balas kecemasan",
          "Sistem kesihatan digital & rekod elektronik (EHR)",
        ],
        spmSubjects: ["Biologi", "Kimia", "Matematik", "Bahasa Inggeris"],
        preUPaths: [
          "Kemasukan diploma selepas SPM",
          "Matrikulasi (Sains)",
          "Asasi Sains",
          "STPM (Sains)",
        ],
        degreePathway:
          "Diploma Kejururawatan (3 tahun) atau Sarjana Muda Sains Kejururawatan (4 tahun), kemudian wajib lulus peperiksaan Lembaga Jururawat Malaysia (LJM)",
        uniExamples: ["UM", "UKM", "UiTM", "IMU", "MAHSA"],
        salaryRange:
          "RM 2,000 – RM 3,500/bln di hospital swasta (awam Gred U29: gaji asas RM 1,800 – RM 2,500, kira-kira RM 2,500 – RM 3,000 dengan elaun)",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "islamic-fintech-specialist",
    family: "finance",
    icon: "Landmark",
    baseSalary: 4000,
    salaryRange: { entry: [3200, 5000], mid: [6500, 9500], senior: [10000, 15000] },
    coreSkills: ["problem-solving", "communication"],
    i18n: {
      en: {
        title: "Financial Services & Islamic Fintech",
        subtitle: "Build fair, Shariah-compliant digital banking and payment services",
        description:
          "Combine finance, technology, and Shariah principles to design digital products, check risks, and prevent financial crime.",
        marketDemand: "High: critical hybrid talent shortage",
        growthTrend:
          "Malaysia holds about 24% of global Islamic financial assets, and global Islamic fintech is projected to reach US$341 billion by 2029, backed by Bank Negara Malaysia (BNM) digital bank licensing.",
        topSkills: [
          "Shariah governance & structuring (BNM / VBI)",
          "Financial data analytics (Python, SQL, Power BI)",
          "RegTech & digital banking platforms (API, Sukuk smart contracts, AML/KYC)",
        ],
        spmSubjects: [
          "Mathematics",
          "Additional Mathematics",
          "Principles of Accounting or Economics",
          "English",
        ],
        preUPaths: [
          "Matrikulasi (Accounting)",
          "STPM",
          "Asasi",
          "Diploma in Islamic Finance",
        ],
        degreePathway:
          "Bachelor's in Islamic Finance, Finance, Financial Technology, or Computer Science, plus certifications (INCEIF PCIF / CIFE / CIFP)",
        uniExamples: ["UIAM", "INCEIF University", "UM", "UKM", "USIM"],
        salaryRange: "RM 3,200 – RM 5,000/mo",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Perkhidmatan Kewangan & Fintech Islam",
        subtitle: "Bina perbankan digital dan pembayaran yang adil serta patuh Syariah",
        description:
          "Gabungkan kewangan, teknologi, dan prinsip Syariah untuk mereka produk digital, menyemak risiko, dan mencegah jenayah kewangan.",
        marketDemand: "Tinggi: kekurangan kritikal bakat hibrid",
        growthTrend:
          "Malaysia memegang kira-kira 24% aset kewangan Islam dunia, dan fintech Islam global diunjurkan mencecah US$341 bilion menjelang 2029, disokong pelesenan bank digital Bank Negara Malaysia (BNM).",
        topSkills: [
          "Tadbir urus & penstrukturan Syariah (BNM / VBI)",
          "Analitik data kewangan (Python, SQL, Power BI)",
          "RegTech & platform perbankan digital (API, kontrak pintar Sukuk, AML/KYC)",
        ],
        spmSubjects: [
          "Matematik",
          "Matematik Tambahan",
          "Prinsip Perakaunan atau Ekonomi",
          "Bahasa Inggeris",
        ],
        preUPaths: [
          "Matrikulasi (Perakaunan)",
          "STPM",
          "Asasi",
          "Diploma Kewangan Islam",
        ],
        degreePathway:
          "Sarjana Muda Kewangan Islam, Kewangan, Teknologi Kewangan, atau Sains Komputer, serta pensijilan (INCEIF PCIF / CIFE / CIFP)",
        uniExamples: ["UIAM", "INCEIF University", "UM", "UKM", "USIM"],
        salaryRange: "RM 3,200 – RM 5,000/bln",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "green-energy-engineer",
    family: "sustainability",
    icon: "Leaf",
    baseSalary: 3800,
    salaryRange: { entry: [3000, 4500], mid: [6500, 10000], senior: [11000, 16000] },
    coreSkills: ["problem-solving", "communication"],
    i18n: {
      en: {
        title: "Green Technology & Renewable Energy",
        subtitle: "Design solar and clean energy projects that cut pollution",
        description:
          "Plan solar PV systems, measure carbon emissions, and manage renewable energy projects from idea to switch-on.",
        marketDemand: "High demand",
        growthTrend:
          "Strongly upward. The National Energy Transition Roadmap (NETR) and a RM300 million green fund target 300,000 renewable energy jobs by 2050.",
        topSkills: [
          "Solar PV system design",
          "ESG & carbon accounting",
          "Renewable energy project management",
        ],
        spmSubjects: ["Physics", "Additional Mathematics", "Chemistry"],
        preUPaths: [
          "Matrikulasi (Science)",
          "Asasi Engineering",
          "STPM (Science)",
          "Diploma in Engineering",
        ],
        degreePathway:
          "Bachelor's in Renewable Energy, Environmental Engineering, Sustainable Technology, or Mechanical Engineering",
        uniExamples: ["UTM", "UKM", "UPM", "UNITEN"],
        salaryRange: "RM 3,000 – RM 4,500/mo",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Teknologi Hijau & Tenaga Boleh Baharu",
        subtitle: "Reka projek solar dan tenaga bersih yang mengurangkan pencemaran",
        description:
          "Rancang sistem solar PV, ukur pelepasan karbon, dan urus projek tenaga boleh baharu daripada idea sehingga beroperasi.",
        marketDemand: "Permintaan tinggi",
        growthTrend:
          "Meningkat dengan kukuh. Hala Tuju Peralihan Tenaga Negara (NETR) dan dana hijau RM300 juta menyasarkan 300,000 pekerjaan tenaga boleh baharu menjelang 2050.",
        topSkills: [
          "Reka bentuk sistem solar PV",
          "ESG & perakaunan karbon",
          "Pengurusan projek tenaga boleh baharu",
        ],
        spmSubjects: ["Fizik", "Matematik Tambahan", "Kimia"],
        preUPaths: [
          "Matrikulasi (Sains)",
          "Asasi Kejuruteraan",
          "STPM (Sains)",
          "Diploma Kejuruteraan",
        ],
        degreePathway:
          "Sarjana Muda Tenaga Boleh Baharu, Kejuruteraan Alam Sekitar, Teknologi Lestari, atau Kejuruteraan Mekanikal",
        uniExamples: ["UTM", "UKM", "UPM", "UNITEN"],
        salaryRange: "RM 3,000 – RM 4,500/bln",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "construction-project-manager",
    family: "construction",
    icon: "HardHat",
    baseSalary: 3600,
    salaryRange: { entry: [2900, 4200], mid: [6000, 9000], senior: [9500, 14500] },
    coreSkills: ["problem-solving", "communication"],
    i18n: {
      en: {
        title: "Construction & Project Management",
        subtitle: "Plan and deliver buildings, rail lines, and data centres",
        description:
          "Turn designs into real structures by planning schedules and budgets, using digital building models, and keeping sites safe.",
        marketDemand: "High demand",
        growthTrend:
          "Steady upward. A shortage of 180,000 skilled workers is expected by 2028, driven by MRT3, highway expansions, and Johor data centre developments.",
        topSkills: [
          "BIM modelling & design",
          "Civil & MEP engineering",
          "Industrialised Building System (IBS) project management",
        ],
        spmSubjects: [
          "Physics",
          "Additional Mathematics",
          "Mathematics",
          "Engineering Drawing",
        ],
        preUPaths: [
          "Matrikulasi (Science)",
          "STPM (Science)",
          "Asasi Engineering",
          "Diploma in Civil Engineering or Quantity Surveying",
        ],
        degreePathway:
          "Bachelor's in Civil Engineering, Construction Management, Structural Engineering, or Quantity Surveying",
        uniExamples: ["UTM", "UM", "UiTM", "UTHM", "USM"],
        salaryRange: "RM 2,900 – RM 4,200/mo (higher for BIM and data centre construction)",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Pembinaan & Pengurusan Projek",
        subtitle: "Rancang dan siapkan bangunan, laluan rel, dan pusat data",
        description:
          "Jadikan reka bentuk sebagai struktur sebenar dengan merancang jadual dan bajet, menggunakan model bangunan digital, dan menjaga keselamatan tapak.",
        marketDemand: "Permintaan tinggi",
        growthTrend:
          "Meningkat secara stabil. Kekurangan 180,000 pekerja mahir dijangka menjelang 2028, didorong oleh MRT3, peluasan lebuh raya, dan pembangunan pusat data di Johor.",
        topSkills: [
          "Pemodelan & reka bentuk BIM",
          "Kejuruteraan awam & MEP",
          "Pengurusan projek Sistem Binaan Berindustri (IBS)",
        ],
        spmSubjects: ["Fizik", "Matematik Tambahan", "Matematik", "Lukisan Kejuruteraan"],
        preUPaths: [
          "Matrikulasi (Sains)",
          "STPM (Sains)",
          "Asasi Kejuruteraan",
          "Diploma Kejuruteraan Awam atau Ukur Bahan",
        ],
        degreePathway:
          "Sarjana Muda Kejuruteraan Awam, Pengurusan Pembinaan, Kejuruteraan Struktur, atau Ukur Bahan",
        uniExamples: ["UTM", "UM", "UiTM", "UTHM", "USM"],
        salaryRange: "RM 2,900 – RM 4,200/bln (lebih tinggi bagi BIM dan pembinaan pusat data)",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "data-analytics-bi",
    family: "business",
    icon: "BarChart3",
    baseSalary: 3500,
    salaryRange: { entry: [2500, 4500], mid: [5500, 8500], senior: [9000, 13500] },
    coreSkills: ["problem-solving", "communication"],
    i18n: {
      en: {
        title: "Data Analytics & Business Intelligence",
        subtitle: "Turn numbers into clear reports that guide decisions",
        description:
          "Query databases, build dashboards, and explain what the figures mean so teams can make better choices.",
        marketDemand: "Moderate to strong demand",
        growthTrend:
          "Growing. Online job offerings rose 17.8% quarter-on-quarter to 654,655 in Q3 2026, with strong employer demand for SQL, Power BI, and reporting.",
        topSkills: ["SQL", "Power BI & Excel", "Business communication & reporting"],
        spmSubjects: ["Mathematics", "Additional Mathematics", "Computer Science or Economics"],
        preUPaths: [
          "Matrikulasi",
          "STPM",
          "Asasi",
          "Diploma in Statistics or Computer Science",
        ],
        degreePathway:
          "Bachelor's in Statistics, Computer Science, Data Science, or Business Analytics",
        uniExamples: ["UM", "UKM", "UUM", "UiTM", "Sunway"],
        salaryRange: "RM 2,500 – RM 4,500/mo",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Analitik Data & Kepintaran Perniagaan",
        subtitle: "Tukar angka menjadi laporan jelas yang membimbing keputusan",
        description:
          "Buat pertanyaan pangkalan data, bina papan pemuka, dan terangkan maksud angka supaya pasukan dapat membuat pilihan yang lebih baik.",
        marketDemand: "Permintaan sederhana hingga kukuh",
        growthTrend:
          "Sedang berkembang. Tawaran kerja dalam talian meningkat 17.8% suku ke suku kepada 654,655 pada suku ketiga 2026, dengan permintaan majikan yang kukuh untuk SQL, Power BI, dan pelaporan.",
        topSkills: ["SQL", "Power BI & Excel", "Komunikasi perniagaan & pelaporan"],
        spmSubjects: ["Matematik", "Matematik Tambahan", "Sains Komputer atau Ekonomi"],
        preUPaths: ["Matrikulasi", "STPM", "Asasi", "Diploma Statistik atau Sains Komputer"],
        degreePathway: "Sarjana Muda Statistik, Sains Komputer, Sains Data, atau Analitik Perniagaan",
        uniExamples: ["UM", "UKM", "UUM", "UiTM", "Sunway"],
        salaryRange: "RM 2,500 – RM 4,500/bln",
        salarySource: SOURCE_MS,
      },
    },
  },
  {
    id: "supply-chain-logistics",
    family: "business",
    icon: "Truck",
    baseSalary: 3300,
    salaryRange: { entry: [2500, 4000], mid: [5200, 8000], senior: [8500, 13000] },
    coreSkills: ["communication", "problem-solving"],
    i18n: {
      en: {
        title: "Supply Chain & Logistics Management",
        subtitle: "Get goods to the right place, on time, at a fair cost",
        description:
          "Track stock, plan purchases, and coordinate suppliers, warehouses, and transport so shelves and orders stay filled.",
        marketDemand: "Moderate to high demand",
        growthTrend:
          "Growing. 4,000+ logistics listings on Indeed and 195,730 national vacancies in H1 2026, driven by e-commerce, domestic trade, and tourism.",
        topSkills: ["Excel & data tracking", "SAP / ERP systems", "Inventory & procurement planning"],
        spmSubjects: ["Mathematics", "Business", "Economics", "English"],
        preUPaths: [
          "STPM",
          "Matrikulasi (Accounting)",
          "Foundation in Business",
          "Diploma in Logistics",
        ],
        degreePathway:
          "Bachelor's or Diploma in Logistics, Supply Chain Management, Business Administration, Transportation, or International Trade",
        uniExamples: ["UUM", "UiTM", "UniKL", "UMT"],
        salaryRange: "RM 2,500 – RM 4,000/mo",
        salarySource: SOURCE_EN,
      },
      ms: {
        title: "Pengurusan Rantaian Bekalan & Logistik",
        subtitle: "Hantar barang ke tempat yang betul, tepat masa, pada kos berpatutan",
        description:
          "Jejak stok, rancang pembelian, dan selaraskan pembekal, gudang, serta pengangkutan supaya rak dan tempahan sentiasa dipenuhi.",
        marketDemand: "Permintaan sederhana hingga tinggi",
        growthTrend:
          "Sedang berkembang. Lebih 4,000 iklan jawatan logistik di Indeed dan 195,730 kekosongan seluruh negara pada separuh pertama 2026, didorong oleh e-dagang, perdagangan domestik, dan pelancongan.",
        topSkills: [
          "Excel & penjejakan data",
          "Sistem SAP / ERP",
          "Perancangan inventori & perolehan",
        ],
        spmSubjects: ["Matematik", "Perniagaan", "Ekonomi", "Bahasa Inggeris"],
        preUPaths: [
          "STPM",
          "Matrikulasi (Perakaunan)",
          "Asasi Perniagaan",
          "Diploma Logistik",
        ],
        degreePathway:
          "Sarjana Muda atau Diploma Logistik, Pengurusan Rantaian Bekalan, Pentadbiran Perniagaan, Pengangkutan, atau Perdagangan Antarabangsa",
        uniExamples: ["UUM", "UiTM", "UniKL", "UMT"],
        salaryRange: "RM 2,500 – RM 4,000/bln",
        salarySource: SOURCE_MS,
      },
    },
  },
];

export const DEFAULT_CAREER_ID = "software-cloud-engineer";

export const CAREER_MAP: Record<string, CareerContent> = Object.fromEntries(
  CAREERS.map((career) => [career.id, career])
);

export function getCareerById(careerId: string): CareerContent | undefined {
  return Object.hasOwn(CAREER_MAP, careerId) ? CAREER_MAP[careerId] : undefined;
}

// Ids from the first five-career catalog that may still be saved in a browser or profile row.
const RETIRED_CAREER_IDS: Record<string, string> = {
  "software-engineer": "software-cloud-engineer",
  "future-doctor": "healthcare-nursing",
};

/** Turns any saved career id into one that exists in the catalog. */
export function resolveCareerId(careerId: string | null | undefined): string {
  if (!careerId) return DEFAULT_CAREER_ID;
  if (getCareerById(careerId)) return careerId;
  return Object.hasOwn(RETIRED_CAREER_IDS, careerId)
    ? RETIRED_CAREER_IDS[careerId]
    : DEFAULT_CAREER_ID;
}
