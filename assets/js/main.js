// ========================================
// 🚀 完整版 main.js - 統一導覽與分頁功能 + 課程區塊 + 工作經驗
// 包含所有原始功能 + 新增課程功能 + 工作經驗區塊
// ========================================

// 全域變數
let currentPage = 1;
let totalPages = 3;
let currentSortOrder = "desc";
let currentProjectPage = 1;
let totalProjectPages = 1;

let eduCurrentPage = 1;
let eduTotalPages = 2;

// 證照資料
const certifications = [
  {
    id: "cert1",
    modalId: "certModal1",
    image: "assets/images/AI900.png",
    title: {
      key: "certs.ai900_title",
      default: "AI-900: Microsoft Azure AI Fundamentals",
    },
    date: { key: "certs.ai900_date", default: "Issuance date: 2023/06/07" },
    dateValue: "2023/06/07",
  },
  {
    id: "cert2",
    modalId: "certModal2",
    image: "assets/images/AWS.png",
    title: {
      key: "certs.aws_title",
      default: "AWS Cloud Data Analysis and Web Crawler Workshop",
    },
    date: { key: "certs.aws_date", default: "Issuance date: 2023/09/22" },
    dateValue: "2023/09/22",
  },
  {
    id: "cert3",
    modalId: "certModal3",
    image: "assets/images/finance.jpg",
    title: {
      key: "certs.fin_title",
      default: "17th FinTech Competency Certificate",
    },
    date: { key: "certs.fin_date", default: "Issuance date: 2024/04/20" },
    dateValue: "2024/04/20",
  },
  {
    id: "cert4",
    modalId: "certModal4",
    image: "assets/images/TOEIC.jpg",
    title: { key: "certs.toeic_title", default: "TOEIC 815" },
    date: { key: "certs.toeic_date", default: "Issuance date: 2024/04/28" },
    dateValue: "2024/04/28",
  },
  {
    id: "cert5",
    modalId: "certModal5",
    image:
      "assets/images/nvidia_certification_build_rag_agent_selflearning_page-0001.jpg",
    title: {
      key: "certs.nvidia_self_title",
      default: "NVIDIA Building RAG Agents with LLMs (Self-learning)",
    },
    date: {
      key: "certs.nvidia_self_date",
      default: "Issuance date: 2025/03/18",
    },
    dateValue: "2025/03/18",
    verifyUrl: "https://learn.nvidia.com/certificates?id=eQI4T6HBStukwgSKjc8b5Q",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Building RAG Agents with LLMs 自學證書",
  },
  {
    id: "cert6",
    modalId: "certModal6",
    image:
      "assets/images/nvidia_certification_build_rag_agent_workshop_page-0001.jpg",
    title: {
      key: "certs.nvidia_ws_title",
      default: "NVIDIA Building RAG Agents with LLMs (Workshop)",
    },
    date: { key: "certs.nvidia_ws_date", default: "Issuance date: 2025/03/18" },
    dateValue: "2025/03/18",
    verifyUrl: "https://learn.nvidia.com/certificates?id=QzZmSkDLS3uiNdRywWTHUg",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Building RAG Agents with LLMs 工作坊證書",
  },
  {
    id: "cert7",
    modalId: "certModal7",
    image:
      "assets/images/Hsin-Ting_Lu_Generative_AI_With_Diffusion_Model_Certification_page-0001.jpg",
    title: {
      key: "",
      default: "NVIDIA Generative AI with Diffusion Models",
    },
    date: {
      key: "certs.nvidia_GenAI_date",
      default: "Issuance date: 2025/04/29",
    },
    dateValue: "2025/04/29",
    verifyUrl: "https://learn.nvidia.com/certificates?id=CcMafkTnRPqpQk_AnFDmRw",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Generative AI with Diffusion Models 證書",
  },
  {
    id: "cert8",
    modalId: "certModal8",
    image: "assets/images/GA4.png",
    title: { key: "", default: "Google Analytics Certification" },
    date: { key: "certs.GA4_date", default: "Issuance date: 2025/04/29" },
    dateValue: "2025/04/29",
  },
  {
    id: "cert9",
    modalId: "certModal9",
    image:
      "assets/images/GoogleCybersecurityProfessionalCertificateV2_Badge.jpg",
    title: {
      key: "",
      default: "Google_Cybersecurity_<br />Professional_CertificateV2",
    },
    date: {
      key: "certs.cybersecurity_date",
      default: "Issuance date: 2025/05/15",
    },
    dateValue: "2025/05/15",
  },
  {
    id: "cert10",
    modalId: "certModal10",
    image:
      "assets/images/Rapid Application Development with Large Language Models (LLMs).jpg",
    title: {
      key: "",
      default:
        "Rapid Application Development with Large Language Models (LLMs)",
    },
    date: { key: "certs.rapidLLM_date", default: "Issuance date: 2025/06/10" },
    dateValue: "2025/06/10",
  },
  {
    id: "cert11",
    modalId: "certModal11",
    image: "assets/images/AI_Powered_Performance_Ads_Certification.jpg",
    title: {
      key: "",
      default: "AI-Powered Performance Ads Certification",
    },
    date: {
      key: "certs.ai_performance_date",
      default: "Issuance date: 2025/06/12",
    },
    dateValue: "2025/06/12",
  },
  {
    id: "cert12",
    modalId: "certModal12",
    image: "assets/images/AI_Powered_Shopping_Ads_Certification.jpg",
    title: {
      key: "",
      default: "AI-Powered Shopping ads Certification",
    },
    date: {
      key: "certs.ai_shopping_date",
      default: "Issuance date: 2025/06/11",
    },
    dateValue: "2025/06/11",
  },
  {
    id: "cert13",
    modalId: "certModal13",
    image: "assets/images/Google_Ads_Apps_Certification.jpg",
    title: {
      key: "",
      default: "Google Ads Apps Certification",
    },
    date: {
      key: "certs.google_ads_apps_date",
      default: "Issuance date: 2025/06/11",
    },
    dateValue: "2025/06/11",
  },

  {
    id: "cert14",
    modalId: "certModal14",
    image: "assets/images/nvidia_llm_prompt_engineering.jpg",
    title: {
      key: "certs.nvidia_llm_prompt_title",
      default: "NVIDIA Building LLM Applications With Prompt Engineering",
    },
    date: {
      key: "certs.nvidia_llm_prompt_date",
      default: "Issuance date: 2025/11/06",
    },
    dateValue: "2025/11/06",
    verifyUrl: "https://learn.nvidia.com/certificates?id=dZfPlGdLRISKUFNDwPnsHg",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Building LLM Applications With Prompt Engineering 證書",
  },
  {
    id: "cert15",
    modalId: "certModal15",
    image: "assets/images/ipas_ai_planner.png",
    title: {
      key: "certs.ipas_title",
      default: "iPAS AI應用規劃師初級能力鑑定",
    },
    date: {
      key: "certs.ipas_date",
      default: "Issuance date: 2026/06/03",
    },
    dateValue: "2026/06/03",
  },
  {
    id: "cert16",
    modalId: "certModal16",
    image: "assets/images/nvidia_building_ai_agents_multimodal_2026.png",
    title: {
      key: "",
      default: "NVIDIA Building AI Agents with Multimodal Models",
    },
    date: {
      key: "certs.nvidia_multimodal_date",
      default: "Issuance date: 2026/11/08",
    },
    dateValue: "2026/11/08",
    verifyUrl: "https://learn.nvidia.com/certificates?id=dDn7BCevQXqBj-2kt-Z1og",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Building AI Agents with Multimodal Models 證書",
  },
  {
    id: "cert17",
    modalId: "certModal17",
    image: "assets/images/nvidia_agentic_ai_llm_2026.png",
    title: {
      key: "certs.nvidia_agentic_llm_title",
      default: "NVIDIA 使用大型語言模型（LLM）建構 Agentic AI 應用程式",
    },
    date: {
      key: "certs.nvidia_agentic_llm_date",
      default: "Issuance date: 2026/11/15",
    },
    dateValue: "2026/11/15",
    verifyUrl: "https://learn.nvidia.com/certificates?id=HiOhj9JTTxquKnyLPAQ5SQ",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Agentic AI 應用程式證書",
  },
  {
    id: "cert18",
    modalId: "certModal18",
    image: "assets/images/nvidia_fundamentals_deep_learning_2025.png",
    title: {
      key: "",
      default: "NVIDIA Fundamentals of Deep Learning",
    },
    date: {
      key: "certs.nvidia_deep_learning_date",
      default: "Issuance date: 2025/11/28",
    },
    dateValue: "2025/11/28",
    verifyUrl: "https://learn.nvidia.com/certificates?id=OXdFIrkZR-CNMiDnIOiJLA",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Fundamentals of Deep Learning 證書",
  },
  {
    id: "cert19",
    modalId: "certModal19",
    image: "assets/images/nvidia_agentic_ai_applications_llm_2026.png",
    title: {
      key: "",
      default: "NVIDIA Building Agentic AI Applications with Large Language Models",
    },
    date: {
      key: "certs.nvidia_agentic_applications_date",
      default: "Issuance date: 2026/11/16",
    },
    dateValue: "2026/11/16",
    verifyUrl: "https://learn.nvidia.com/certificates?id=GihVlCsrSCqJLnkT25bKRQ",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Building Agentic AI Applications with Large Language Models 證書",
    cropImage: true,
  },
  {
    id: "cert20",
    modalId: "certModal20",
    image: "assets/images/nvidia_generative_ai_diffusion_models_instructor_led_2026.png",
    title: {
      key: "certs.nvidia_diffusion_instructor_title",
      default: "NVIDIA Generative AI with Diffusion Models (Instructor-Led)",
    },
    date: {
      key: "certs.nvidia_diffusion_instructor_date",
      default: "Issuance date: 2026/11/16",
    },
    dateValue: "2026/11/16",
    verifyUrl: "https://learn.nvidia.com/certificates?id=A5KA1pYmRH2tHNLl8VAjTw",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Generative AI with Diffusion Models 講師授課證書",
  },
  {
    id: "cert21",
    modalId: "certModal21",
    image: "assets/images/nvidia_accelerated_computing_cuda_python_2026.jpg",
    title: {
      key: "",
      default: "NVIDIA Fundamentals of Accelerated Computing with CUDA Python",
    },
    date: {
      key: "certs.nvidia_cuda_python_date",
      default: "Issuance date: 2026/11/22",
    },
    dateValue: "2026/11/22",
    verifyUrl: "https://learn.nvidia.com/certificates?id=HOk_5g-FTgCLTf24NGBdyg",
    imageClass: "cert-img--nvidia",
    imageAlt: "NVIDIA Fundamentals of Accelerated Computing with CUDA Python 證書",
    cropImage: true,
  },
];

// Seminar 分頁變數
let currentSeminarPage = 1;
let totalSeminarPages = 2;
let currentSeminarSortOrder = "desc";

// 專案清單：新增專案時請一併填寫 addedAt（加入本站的時間，ISO 8601），
// 「時間 (新到舊) / (舊到新)」排序即以此欄位為準，未填寫時才退回 year。
const enhancedProjectsData = [
  {
    id: "aicup2026",
    title: "AI CUP 2026 玉山人工智慧公開挑戰賽",
    subtitle: "Agent 基金經理人：打造你的最佳 ETF 投資組合",
    image: "assets/images/aicup2026_project.svg",
    link: "https://esun-ai-challenge.tw/events/fundaiagent",
    isExternal: true,
    importance: 5,
    year: 2026,
    addedAt: "2026-09-16T23:11:37+08:00",
    category: "innovation",
    categoryLabel: "Innovation",
    tech: ["AI AGENT", "ETF", "FINTECH", "COMPETITION"],
    description: "打造自主分析台股市場、配置資產並管理 ETF 投資組合的 AI Agent。",
  },
  {
    id: "aitcp",
    title: "AI 跨域共創 × 社會福祉服務",
    subtitle: "教育部人工智慧跨域共創與實踐應用課程｜資管 × 社工",
    image: "assets/images/aitcp_project.svg",
    link: "AITCP.html",
    isExternal: false,
    importance: 5,
    year: 2026,
    addedAt: "2026-09-16T22:22:05+08:00",
    category: "government",
    categoryLabel: "Government",
    tech: ["AGENTIC AI", "RAG", "SOCIAL WELL-BEING", "EDUCATION"],
    description: "以代理式 AI 與人工智慧課程串連早療、兒福與新住民服務場域。",
  },
  {
    id: "ntpu_ai",
    title: "NTPU AI",
    link: "https://ai.ntpu.ai/",
    domain: "ai.ntpu.ai",
    isExternal: true,
    isService: true,
    importance: 5,
    year: 2026,
    addedAt: "2026-09-11T22:05:48+08:00",
    category: "platform",
    description: "國立臺北大學 NTPU AI 提供全校師生免費生成式 AI 服務，落實 AI 普惠與教育平權，讓每位學生都能平等運用 AI 資源，提升學習與創新能力。",
    tech: ["GENERATIVE AI", "EDUCATION", "NTPU"],
  },
  {
    id: "ntpu_aia",
    title: "NTPU AI Assistant",
    link: "https://aia.ntpu.ai/",
    domain: "aia.ntpu.ai",
    isExternal: true,
    isService: true,
    importance: 5,
    year: 2026,
    addedAt: "2026-09-11T22:05:48+08:00",
    category: "assistant",
    description: "國立臺北大學校園智慧問答助理，目前服務範圍：體育室、通識教育中心、語言中心、教務處、學務處、人事室、總務處，未來將逐步擴充。",
    tech: ["AI ASSISTANT", "Q&A", "NTPU"],
  },
  {
    id: "esg",
    title: "ML-ESG Compliance Report",
    subtitle: "NTCIR-19 2025-2026 國際研究計畫",
    image: "assets/images/esg_project.png",
    link: "ESG.html",
    isExternal: false, // 內部連結
    importance: 5,
    year: 2025,
    addedAt: "2025-06-19T21:07:22+08:00",
    category: "research",
    categoryLabel: "Research",
    tech: ["AI", "NLP", "ESG", "FINANCE"],
    description: "參與國際頂級資訊檢索會議的ESG合規性報告研究",
  },
  // 🆕 新增：智慧代理與實體AI機器人課程推動計畫
  {
    id: "napa",
    title: "智慧代理與實體AI機器人課程推動計畫",
    subtitle: "教育部資科司指導 | 中央大學主辦 | 台北大學、清華大學協辦",
    image: "assets/images/napa_project.png",
    link: "https://napaincu.github.io/",
    isExternal: true,
    importance: 5,
    year: 2026,
    addedAt: "2026-01-18T02:02:56+08:00",
    category: "government",
    categoryLabel: "Government",
    tech: ["AI AGENT", "ROBOTICS", "EDUCATION", "MOE"],
    description: "教育部資科司指導的智慧代理與實體AI機器人教育推動計畫",
  },
  {
    id: "veripromise",
    title: "VeriPromiseESG 2026",
    subtitle: "ESG 永續承諾驗證競賽與標註資料蒐集計畫",
    image: "assets/images/veripromise_esg.png",
    link: "https://veripromiseesg.github.io/",
    isExternal: true,
    importance: 5,
    year: 2026,
    addedAt: "2025-09-14T17:52:08+08:00",
    category: "research",
    categoryLabel: "Research",
    tech: ["ESG", "DATA COLLECTION", "VERIFICATION", "COMPETITION"],
    description: "ESG永續承諾驗證競賽與資料標註計畫",
  },
  {
    id: "nstc",
    title: "NSTC 包容科技計畫",
    subtitle: "多模態跨語言對話系統",
    image: "assets/images/NSTC_Index.png",
    link: "NSTC_Project.html",
    isExternal: false,
    importance: 5,
    year: 2025,
    addedAt: "2025-06-19T21:07:22+08:00",
    category: "government",
    categoryLabel: "Government",
    tech: ["MULTIMODAL", "AI", "DIALOGUE", "NLP"],
    description: "國科會重點資助的包容性科技研究計畫",
  },
  {
    id: "smartcity",
    title: "Smart City Large Language Model Agent System",
    subtitle: "智慧城市大語言模型代理系統",
    image: "assets/images/smart city.png",
    link: "Smart_City.html",
    isExternal: false,
    importance: 4,
    year: 2024,
    addedAt: "2025-06-19T21:07:22+08:00",
    category: "innovation",
    categoryLabel: "Innovation",
    tech: ["LLM", "SMART CITY", "AGENT", "AI"],
    description: "運用大語言模型技術打造的智慧城市解決方案",
  },
  {
    id: "marketing",
    title: "國科會-氛享水晶Bot",
    subtitle: "智慧行銷聊天機器人",
    image: "assets/images/氛享海報.png",
    link: "marketing.html",
    isExternal: false,
    importance: 4,
    year: 2024,
    addedAt: "2025-06-19T21:07:22+08:00",
    category: "government",
    categoryLabel: "Government",
    tech: ["CHATBOT", "MARKETING", "AI", "NLP"],
    description: "與國科會合作開發的智慧行銷機器人系統",
  },
  {
    id: "cancer",
    title: "大學專題-癌資機模人",
    subtitle: "癌症資料智慧分析系統",
    image: "assets/images/cancer_project.png",
    link: "cancer.html",
    isExternal: false,
    importance: 3,
    year: 2023,
    addedAt: "2025-06-19T21:07:22+08:00",
    category: "academic",
    categoryLabel: "Academic",
    tech: ["MEDICAL AI", "MACHINE LEARNING", "DATA ANALYSIS"],
    description: "大學期間開發的癌症資料分析專題系統",
  },
];

// 排序選項定義
const enhancedSortOptions = {
  yearDesc: (a, b) => compareProjectAddedTime(b, a),
  yearAsc: (a, b) => compareProjectAddedTime(a, b),
  alphabetical: (a, b) => {
    return a.title.localeCompare(b.title);
  },
};

// 依「計畫加入時間」由舊到新比較；時間相同時再比年份與重要度，避免同批加入的專案順序錯亂
function compareProjectAddedTime(a, b) {
  const timeDiff = getProjectAddedTime(a) - getProjectAddedTime(b);
  if (timeDiff !== 0) {
    return timeDiff;
  }
  if (a.year !== b.year) {
    return a.year - b.year;
  }
  return a.importance - b.importance;
}

// 取得專案加入時間（addedAt）；未填寫時退回該專案年份的 1 月 1 日
function getProjectAddedTime(project) {
  const parsedDate = Date.parse(project.addedAt || "");
  return Number.isNaN(parsedDate) ? Date.UTC(project.year, 0, 1) : parsedDate;
}

// 分類顏色配置
const categoryConfig = {
  research: {
    color: "#28a745",
    bgColor: "rgba(40, 167, 69, 0.1)",
    icon: "🔬",
  },
  government: {
    color: "#007bff",
    bgColor: "rgba(0, 123, 255, 0.1)",
    icon: "🏛️",
  },
  innovation: {
    color: "#fd7e14",
    bgColor: "rgba(253, 126, 20, 0.1)",
    icon: "💡",
  },
  academic: {
    color: "#6f42c1",
    bgColor: "rgba(111, 66, 193, 0.1)",
    icon: "🎓",
  },
};

// i18next 資源
const resources = {
  zh: {
    translation: {
      nav: {
        home: "首頁 Home",
        education: "學習經歷",
        experience: "工作經驗",
        seminar: "研討會發表",
        publications: "論文發表",
        certifications: "證書",
        projects: "計畫",
        courses: "碩士課程",
        school: "就讀學校",
      },
      header: {
        role: "研究助理 · IFIT Lab",
        countdown: "碩士畢業倒數",
        search: "搜尋證書名稱、年份或編號",
        empty: "找不到符合的證書",
      },
      main: {
        intro:
          '我就讀於國立臺北大學資訊管理研究所，在<a href="https://www.aifitesg.org/" target="_blank" rel="noopener noreferrer" class="ifit-link"><strong>智慧金融創新科技實驗室 (IFIT Lab)</strong></a> 從事多語言人工智慧與 ESG 研究。',
      },
      section: {
        education: "學習經歷",
        experience: "工作經驗",
        seminar: "研討會發表",
        publications: "論文發表 Publications",
        certifications: "證書",
        projects: "計畫",
        courses: "碩士課程 Graduate Courses",
        school: "就讀學校",
      },
      experience: {
        taai_period: "會期：2026.11.20–2026.11.21",
        taai_title: "工作人員統籌",
        taai_company: "TAAI 2026｜第 31 屆人工智慧技術與應用國際研討會",
        taai_task: "擔任 TAAI 2026 工作人員統籌之一",
        researcher_period: "2024.04 - Now",
        researcher_title: "研究助理",
        researcher_company: "智慧金融創新科技實驗室 (IFIT Lab), NTPU",
        researcher_task1:
          "國科會「以包容為導向之科技計畫」推動與協調計畫，子計畫三：包容溝通支持多模態跨語言任務導向對話系統 (NSTC)",
        researcher_task2: "資策會-智慧城市大型語言模型代理人系統",

        emi_period: "2026.09 - Now",
        emi_title: "EMI 助教 — 代理式AI創新應用",
        emi_company: "國立臺北大學",
        emi_course: "代理式AI創新應用（Agentic AI Innovative Applications，M5276）",

        nvidia_period: "2025.03 - 2025.12",
        nvidia_title: "NVIDIA師生共群計畫負責人",
        nvidia_company: "NVIDIA Student-Faculty Collaboration Program Leader",
        nvidia_task1: "協助在學校舉辦與NVIDIA相關講座以及課程",
        nvidia_task2: "協助辦理AI相關競賽",
        nvidia_task3: "完成NVIDIA課程證照",
      },
      sort: {
        label: "排序方式:",
        desc: "新到舊",
        asc: "舊到新",
      },
      footer: {
        contact: "聯絡資訊",
        follow: "追蹤我",
        textwidget: "文字模組",
        formwidget: "表單模組",
      },
      certs: {
        ai900_title: "AI-900: 微軟 Azure AI 基礎證照",
        ai900_date: "發證日期: 2023/06/07",
        aws_title: "AWS雲端數據分析與爬蟲工作坊",
        aws_date: "發證日期: 2023/09/22",
        fin_title: "第17屆 金融科技力證照",
        fin_date: "發證日期: 2024/04/20",
        toeic_title: "多益815分",
        toeic_date: "發證日期: 2024/04/28",
        nvidia_self_title: "NVIDIA Building RAG Agents with LLMs（自學）",
        nvidia_self_date: "發證日期: 2025/03/18",
        nvidia_ws_title: "NVIDIA Building RAG Agents with LLMs（工作坊）",
        nvidia_ws_date: "發證日期: 2025/03/18",
        nvidia_GenAI_date: "發證日期: 2025/04/29",
        GA4_date: "發證日期: 2025/04/29",
        cybersecurity_date: "發證日期: 2025/05/15",
        rapidLLM_date: "發證日期: 2025/06/10",
        ai_performance_date: "發證日期: 2025/06/12",
        ai_shopping_date: "發證日期: 2025/06/11",
        google_ads_apps_date: "發證日期: 2025/06/11",
        nvidia_llm_prompt_title:
          "NVIDIA Building LLM Applications With Prompt Engineering",
        nvidia_llm_prompt_date: "發證日期: 2025/11/06",
        ipas_title: "iPAS AI應用規劃師初級能力鑑定",
        ipas_date: "發證日期: 2026/06/03",
        nvidia_multimodal_date: "發證日期: 2026/11/08",
        nvidia_agentic_llm_title: "NVIDIA 使用大型語言模型（LLM）建構 Agentic AI 應用程式",
        nvidia_agentic_llm_date: "發證日期: 2026/11/15",
        nvidia_deep_learning_date: "發證日期: 2025/11/28",
        nvidia_agentic_applications_date: "發證日期: 2026/11/16",
        nvidia_diffusion_instructor_title: "NVIDIA Generative AI with Diffusion Models（講師授課）",
        nvidia_diffusion_instructor_date: "發證日期: 2026/11/16",
        nvidia_cuda_python_date: "發證日期: 2026/11/22",
        verify_certificate: "至 NVIDIA 驗證證書",
        total_count: "證照總數：",
      },
      projects: {
        platform: "平台",
        assistant: "問答助理",
        external: "外部連結",
        service_status: "服務中",
        ntpu_ai_description: "國立臺北大學 NTPU AI 提供全校師生免費生成式 AI 服務，落實 AI 普惠與教育平權，讓每位學生都能平等運用 AI 資源，提升學習與創新能力。",
        ntpu_aia_description: "國立臺北大學校園智慧問答助理，目前服務範圍：體育室、通識教育中心、語言中心、教務處、學務處、人事室、總務處，未來將逐步擴充。",
        total_count: "專案總數：",
        sort_time_desc: "📅 時間 (新到舊)",
        sort_time_asc: "⏰ 時間 (舊到新)",
        sort_alphabetical: "🔤 字母排序",
        hint_time_desc: "📅 按時間排序：最新的專案在前面",
        hint_time_asc: "⏰ 按時間排序：最早的專案在前面",
        hint_alphabetical: "🔤 按字母排序：A-Z 順序排列",
        napa_title: "智慧代理與實體AI機器人課程推動計畫",
        napa_subtitle:
          "教育部資科司指導 | 中央大學主辦 | 台北大學、清華大學協辦",
      },
      seminar: {
        paper: "論文",
        poster: "海報",
        slides: "簡報",
        proceedings: "論文集",
        website: "網站",
        photos: "相簿",
        news: "新聞",
        certificate: "證書",
        abstract: "摘要",
        details: "詳情",
        asonam_date: "2026 | 摩洛哥拉巴特",
        iri_date: "2026/07/31–08/02 | 美國華盛頓州",
        regcom_date: "2026/12/09 | 日本東京",
        title1: "國際品質管理研討會",
        date1: "發證日期: 2023/11/18",
        title2: "IMP2024第29屆資訊管理暨實務研討會",
        date2: "發證日期: 2024/11/21",
        title3: "品質學報接受稿件刊登",
        date3: "接受日期: 2024/08/31",
        title4: "包容性溝通系統與RAG增強多語言多模態對話能力",
        date4: "發表日期: 2025/07/04",
        subtitle4: "2025台灣雲端與服務運算研討會(TWSC2 2025)",
        title5: "ASONAM 2025 研究論文",
        date5: "發表日期: 2025/08/15",
        subtitle5: "ASONAM 2025 - IEEE/ACM 社群網路分析與挖掘國際會議",
        title6: "ITAM-31 國際研討會",
        date6: "參加日期: 2025/10/26-30",
        subtitle6:
          "31st International Conference on IT Applications and Management / Gyeongsang National University, Jinju, Korea",
        title7: "IMP2025 第30屆國際資訊管理暨實務研討會",
        date7: "發表日期: 2025/12/20",
        subtitle7:
          "SentiPromiseESG: Sentiment Analysis of Sustainability Promises Across Industries",
        modal7_cert_title: "參加證書",
        modal7_photo_title: "研討會合照",
      },
      education: {
        fju_title: "輔仁大學第40屆優秀專題",
        fju_date: "發證日期: 2023/05/27",
        innohack_title: "2023叡陽資訊黑客松競賽",
        innohack_date: "發證日期: 2023/09/13",
        ict_title: "第28屆大專院校資訊應用服務創新競賽",
        ict_date: "發證日期: 2023/11/04",
        iii_title: "資策會科技日",
        iii_date: "參加日期: 2024/11/07",
        usr_title: "2025 NTPU USR × REsolution 永續科技提案競賽",
        usr_subtitle: "第一名 - CYBJ (Create Your Better Journey)",
        usr_date: "發證日期: 2025/12/12",
        usr_modal_title: "2025 NTPU USR × REsolution 永續科技提案競賽 第一名",
        usr_modal_team: "團隊: CYBJ (Create Your Better Journey)",
        usr_modal_members: "成員: 陳柏臻、蕭文欣、吳承耘、盧信廷",
        usr_modal_date: "發證日期: 2025/12/12",
        usr_modal_award: "獎項: 第一名 (獎金 NT$ 12,000)",
        usr_modal_news: "觀看新聞採訪",
        emi_title: "商學院英語授課 資管模組 課程修習證書",
        emi_date: "發證日期: 2026/04/30",
        gdg_title: "GDG on Campus NTPU 受邀講師",
        smu_title: "新加坡管理大學論文報告",
        smu_subtitle: "Evaluating Retrieval Augmentation for Multilingual ESG Promise Verification Across Model Capability Tiers and Modeling Paradigms",
        smu_date: "日期: 2026/10/20",
        smu_slides: "投影片",
        smu_photos: "相簿",
        gdg_subtitle: "跨領域經驗分享講座講者",
        gdg_date: "日期: 2026/03/02",
        gdg_modal_title:
          "114-2活動【20260302 雙軌成長公式：把大學變成你的履歷養成場】",
        gdg_modal_org: "主辦：Google 學生開發者社群 - 臺北大學",
        gdg_modal_role: "角色：受邀講者",
        gdg_modal_date: "日期：民國115年3月2日",
      },
      page: {
        current: "第",
        of: "頁，共",
        total: "頁",
        jump: "跳至",
        page: "頁",
        go: "GO",
        current_short: "第",
        of_short: "頁，共",
        goto: "跳至",
      },
      courses: {
        select_semester: "選擇學期:",
        semester_1_1: "碩一上",
        semester_1_2: "碩一下",
        semester_2_1: "碩二上",
        semester_2_2: "碩二下",
        software_engineering: "軟體工程 Software Engineering",
        software_engineering_team: "Group 3 - appetAIwan 團隊",
        software_engineering_prof: "Min Yuh Day 教授",
        software_engineering_pdf: "期中專案報告 (PDF)",
        software_engineering_date: "2025/06/04",
        software_engineering_status: "狀態: 已完成",
        generative_ai: "生成式AI創新應用 Generative AI",
        generative_ai_team: "NovaPet 團隊",
        generative_ai_prof: "Min-Yuh Day 教授",
        generative_ai_pdf: "期末專案報告 (PDF)",
        generative_ai_date: "2025/06/02",
        generative_ai_status: "狀態: 已完成",
        coming_soon_title_1_2: "碩一下課程敬請期待",
        coming_soon_subtitle_1_2: "Year 1 · Term 1 Semester Coming Soon",
        coming_soon_time_1_2: "預計開始時間：2026年2月",
        coming_soon_title_2_1: "碩二上課程敬請期待",
        coming_soon_subtitle_2_1: "Year 2 · Term 2 Semester Coming Soon",
        coming_soon_time_2_1: "預計開始時間：2026年9月",
        coming_soon_title_2_2: "碩二下課程敬請期待",
        coming_soon_subtitle_2_2: "Year 2 · Term 1 Semester Coming Soon",
        coming_soon_time_2_2: "預計開始時間：2027年2月",
        research_methods: "研究方法 Research Methods",
        research_methods_project: "虛假文獻偵測系統發展",
        research_methods_prof: "汪志堅、賴正育 教授", // ✅ 兩位教授
        research_methods_github: "GitHub 專案原始碼",
        research_methods_date: "2026/06",
        research_methods_status: "狀態: 已完成", // ✅ 已完成
        corporate_governance: "系統與網路管理 System and Network Management",
        corporate_governance_team: "盧信廷、蔡忠叡",
        corporate_governance_prof: "溫演福 博士",
        corporate_governance_github: "GitHub 專案原始碼",
        corporate_governance_date: "2026/06/08",
        corporate_governance_status: "狀態: 已完成",
      },
    },
  },
  en: {
    translation: {
      nav: {
        home: "Home",
        education: "Education",
        experience: "Experience",
        seminar: "Presentations",
        publications: "Publications",
        certifications: "Certifications",
        projects: "Projects",
        courses: "Courses",
        school: "School",
      },
      header: {
        role: "Research Assistant · IFIT Lab",
        countdown: "Graduation countdown",
        search: "Search by certificate, year or ID",
        empty: "No matching certificates",
      },
      main: {
        intro:
          'I study information management at National Taipei University and work on multilingual AI and ESG research at the <a href="https://www.aifitesg.org/" target="_blank" rel="noopener noreferrer" class="ifit-link"><strong>Intelligent Financial Innovation Technology Lab (IFIT Lab)</strong></a>.',
      },
      section: {
        education: "Educational Background",
        experience: "Work Experience",
        seminar: "Conference Presentations",
        publications: "Publications",
        certifications: "Certifications",
        projects: "Projects",
        courses: "Graduate Courses",
        school: "School",
      },
      experience: {
        taai_period: "Conference dates: 2026.11.20–2026.11.21",
        taai_title: "Conference Staff Coordinator",
        taai_company: "TAAI 2026 | 31st International Conference on Technologies and Applications of Artificial Intelligence",
        taai_task: "Served as one of the conference staff coordinators for TAAI 2026",
        researcher_period: "2024.04 - Now",
        researcher_title: "Researcher",
        researcher_company:
          "Intelligent Financial Innovation Technology Lab (IFIT Lab), NTPU",
        researcher_task1:
          "Inclusive AI Dialogue Assistive Device Project, sub-project 3: Multimodal Cross-lingual Task-Oriented Dialogue System for Inclusive Communication Support (NSTC)",
        researcher_task2:
          "Large Language Model Agent System for Smart City (III)",

        emi_period: "2026.09 - Now",
        emi_title: "EMI Teaching Assistant — Agentic AI Innovative Applications",
        emi_company: "National Taipei University",
        emi_course: "Agentic AI Innovative Applications (M5276)",

        nvidia_period: "2025.03 - 2025.12",
        nvidia_title: "NVIDIA Student-Faculty Collaboration Program Leader",
        nvidia_company: "NVIDIA Student-Faculty Collaboration Program Leader",
        nvidia_task1:
          "Assist in organizing NVIDIA-related lectures and courses at school",
        nvidia_task2: "Assist in organizing AI-related competitions",
        nvidia_task3: "Complete NVIDIA course certifications",
      },
      sort: {
        label: "Sort by:",
        desc: "Newest to Oldest",
        asc: "Oldest to Newest",
      },
      footer: {
        contact: "Contact",
        follow: "Follow me",
        textwidget: "Text widget",
        formwidget: "Form widget",
      },
      certs: {
        ai900_title: "AI-900: Microsoft Azure AI Fundamentals",
        ai900_date: "Issuance date: 2023/06/07",
        aws_title: "AWS Cloud Data Analysis and Web Crawler Workshop",
        aws_date: "Issuance date: 2023/09/22",
        fin_title: "17th FinTech Competency Certificate",
        fin_date: "Issuance date: 2024/04/20",
        toeic_title: "TOEIC 815",
        toeic_date: "Issuance date: 2024/04/28",
        nvidia_self_title: "NVIDIA Building RAG Agents with LLMs (Self-learning)",
        nvidia_self_date: "Issuance date: 2025/03/18",
        nvidia_ws_title: "NVIDIA Building RAG Agents with LLMs (Workshop)",
        nvidia_ws_date: "Issuance date: 2025/03/18",
        nvidia_GenAI_date: "Issuance date: 2025/04/29",
        GA4_date: "Issuance date: 2025/04/29",
        cybersecurity_date: "Issuance date: 2025/05/15",
        rapidLLM_date: "Issuance date: 2025/06/10",
        ai_performance_date: "Issuance date: 2025/06/12",
        ai_shopping_date: "Issuance date: 2025/06/11",
        google_ads_apps_date: "Issuance date: 2025/06/11",
        nvidia_llm_prompt_title:
          "NVIDIA Building LLM Applications With Prompt Engineering",
        nvidia_llm_prompt_date: "Issuance date: 2025/11/06",
        ipas_title: "iPAS AI Application Planner Certification (Basic)",
        ipas_date: "Issuance date: 2026/06/03",
        nvidia_multimodal_date: "Issuance date: 2026/11/08",
        nvidia_agentic_llm_title: "NVIDIA 使用大型語言模型（LLM）建構 Agentic AI 應用程式",
        nvidia_agentic_llm_date: "Issuance date: 2026/11/15",
        nvidia_deep_learning_date: "Issuance date: 2025/11/28",
        nvidia_agentic_applications_date: "Issuance date: 2026/11/16",
        nvidia_diffusion_instructor_title: "NVIDIA Generative AI with Diffusion Models (Instructor-Led)",
        nvidia_diffusion_instructor_date: "Issuance date: 2026/11/16",
        nvidia_cuda_python_date: "Issuance date: 2026/11/22",
        verify_certificate: "Verify on NVIDIA",
        total_count: "Total Certifications:",
      },
      projects: {
        platform: "Platform",
        assistant: "Q&A Assistant",
        external: "External link",
        service_status: "Live",
        ntpu_ai_description: "NTPU AI provides free generative AI services to all National Taipei University students and faculty, promoting inclusive access and educational equity so every student can use AI resources to enhance learning and innovation.",
        ntpu_aia_description: "National Taipei University's campus Q&A assistant currently covers Physical Education, General Education, the Language Center, Academic Affairs, Student Affairs, Personnel, and General Affairs, with more services to come.",
        total_count: "Total Projects:",
        sort_time_desc: "📅 Time (Newest to Oldest)",
        sort_time_asc: "⏰ Time (Oldest to Newest)",
        sort_alphabetical: "🔤 Alphabetical Order",
        hint_time_desc: "📅 Sorted by time: Newest projects first",
        hint_time_asc: "⏰ Sorted by time: Oldest projects first",
        hint_alphabetical: "🔤 Sorted alphabetically: A-Z order",
        napa_title:
          "AI Agent and Physical AI Robot Curriculum Development Project",
        napa_subtitle:
          "Guided by MOE DOIT | Hosted by NCU | Co-hosted by NTPU & NTHU",
      },
      seminar: {
        paper: "Paper",
        poster: "Poster",
        slides: "Slides",
        proceedings: "Proceedings",
        website: "Website",
        photos: "Photos",
        news: "News",
        certificate: "Certificate",
        abstract: "Abstract",
        details: "Details",
        asonam_date: "2026 | Rabat, Morocco",
        iri_date: "2026/07/31–08/02 | Washington State, USA",
        regcom_date: "2026/12/09 | Tokyo, Japan",
        title1: "International Quality Management Seminar",
        date1: "Issuance date: 2023/11/18",
        title2:
          "IMP2024 — The 29th Workshop on Information Management & Practice",
        date2: "Issuance date: 2024/11/21",
        title3:
          "The Journal of Quality has accepted the manuscript for publication",
        date3: "Accepted Date: 2024/08/31",
        title4:
          "2025 Taiwan Symposium On Cloud And Services Computing (TWSC2 2025)",
        date4: "Presentation Date: 2025/07/04",
        subtitle4:
          "Implementing an Inclusive Communication System with RAG-enhanced Multilingual and Multimodal Dialogue Capabilities",
        title5: "ASONAM 2025 Research Paper",
        date5: "Presentation Date: 2025/08/15",
        subtitle5:
          "ASONAM 2025 - IEEE/ACM International Conference on Advances in Social Networks Analysis and Mining",
        title6: "ITAM-31 International Conference",
        date6: "Participation Date: 2025/10/26-30",
        subtitle6:
          "31st International Conference on IT Applications and Management / Gyeongsang National University, Jinju, Korea",
        title7:
          "IMP2025 — The 30th International Conference on Information Management & Practice",
        date7: "Presentation Date: 2025/12/20",
        subtitle7:
          "SentiPromiseESG: Sentiment Analysis of Sustainability Promises Across Industries",
        modal7_cert_title: "Certificate of Participation",
        modal7_photo_title: "Conference Group Photo",
      },
      education: {
        fju_title: "Fu Jen Catholic University's 40th Outstanding Projects",
        fju_date: "Issuance date: 2023/05/27",
        innohack_title: "2023 Ruiyang Information Hackathon Competition",
        innohack_date: "Issuance date: 2023/09/13",
        ict_title: "28th Intercollegiate ICT Innovation Competition",
        ict_date: "Issuance date: 2023/11/04",
        iii_title: "III Technology Day",
        iii_date: "Participation date: 2024/11/07",
        usr_title:
          "2025 NTPU USR × REsolution Sustainable Technology Competition",
        usr_subtitle: "1st Place - CYBJ (Create Your Better Journey)",
        usr_date: "Issued: 2025/12/12",
        usr_modal_title: "2025 NTPU USR × REsolution Competition - 1st Place",
        usr_modal_team: "Team: CYBJ (Create Your Better Journey)",
        usr_modal_members:
          "Members: Chen Po-Chen, Hsiao Wen-Hsin, Wu Cheng-Yun, Lu Hsin-Ting",
        usr_modal_date: "Issued: December 12, 2025",
        usr_modal_award: "Award: 1st Place (Prize: NT$ 12,000)",
        usr_modal_news: "Watch News Interview",
        emi_title: "COB EMI Information Management Module Certificate",
        emi_date: "Issuance date: 2026/04/30",
        gdg_title: "GDG on Campus NTPU - Invited Speaker",
        smu_title: "Research Presentation at Singapore Management University",
        smu_subtitle: "Evaluating Retrieval Augmentation for Multilingual ESG Promise Verification Across Model Capability Tiers and Modeling Paradigms",
        smu_date: "Date: 2026/10/20",
        smu_slides: "Slides",
        smu_photos: "Photos",
        gdg_subtitle: "Cross-disciplinary Experience Sharing Seminar Speaker",
        gdg_date: "Date: 2026/03/02",
        gdg_modal_title:
          "Semester 114-2 Event【20260302 Dual-Track Growth Formula: Turn University into Your Resume】",
        gdg_modal_org: "Organizer: Google Developer Groups on Campus - NTPU",
        gdg_modal_role: "Role: Invited Speaker",
        gdg_modal_date: "Date: March 2, 2026",
      },
      page: {
        current: "Page",
        of: "of",
        total: "",
        jump: "Go to",
        page: "",
        go: "GO",
        current_short: "Page",
        of_short: "of",
        goto: "Go to",
      },
      courses: {
        select_semester: "Select Semester:",
        semester_1_1: "Year 1 · Term 1",
        semester_1_2: "Year 1 · Term 2",
        semester_2_1: "Year 2 · Term 1",
        semester_2_2: "Year 2 · Term 2",
        software_engineering: "Software Engineering",
        software_engineering_team: "Group 3 - appetAIwan Team",
        software_engineering_prof: "Professor Min Yuh Day",
        software_engineering_pdf: "Midterm Project Report (PDF)",
        software_engineering_date: "2025/06/04",
        software_engineering_status: "Status: Completed",
        generative_ai: "Generative AI Innovation Application",
        generative_ai_team: "NovaPet Team",
        generative_ai_prof: "Professor Min-Yuh Day",
        generative_ai_pdf: "Final Project Report (PDF)",
        generative_ai_date: "2025/06/02",
        generative_ai_status: "Status: Completed",
        coming_soon_title_1_2: "Year 1 · Term 1 Coming Soon",
        coming_soon_subtitle_1_2: "課程即將推出",
        coming_soon_time_1_2: "Expected Start: February 2026",
        coming_soon_title_2_1: "Year 2 · Term 2 Coming Soon",
        coming_soon_subtitle_2_1: "課程即將推出",
        coming_soon_time_2_1: "Expected Start: September 2026",
        coming_soon_title_2_2: "Year 2 · Term 1 Coming Soon",
        coming_soon_subtitle_2_2: "課程即將推出",
        coming_soon_time_2_2: "Expected Start: February 2027",
        research_methods: "Research Methods",
        research_methods_project:
          "Development and Evaluation of a Detection System for Identifying Fabricated References",
        research_methods_prof: "Professor Chih-Chien Wang, Cheng-Yu Lai", // ✅ 兩位教授
        research_methods_github: "GitHub Repository",
        research_methods_date: "June 2026",
        research_methods_status: "Status: Completed", // ✅ 已完成
        corporate_governance: "System and Network Management",
        corporate_governance_team: "Hsin-Ting Lu, Chung-Jui Tsai",
        corporate_governance_prof: "Professor Yen-Fu Wen",
        corporate_governance_github: "GitHub Repository",
        corporate_governance_date: "2026/06/08",
        corporate_governance_status: "Status: Completed",
      },
    },
  },
};

// ========================================
// 🔧 工具函數
// ========================================

// 學習經歷分頁更新
function updateEduPagination() {
  $("#education .cert-page").removeClass("active").hide();
  $(`#education .cert-page[data-page="${eduCurrentPage}"]`).addClass("active").show();

  $("#edu-page-indicators").empty();
  for (let i = 1; i <= eduTotalPages; i++) {
    const dotClass = i === eduCurrentPage ? "active" : "";
    const ariaSelected = i === eduCurrentPage ? "true" : "false";
    const dot = `<button class="page-dot ${dotClass}" data-page="${i}" role="tab" aria-label="第 ${i} 頁" aria-selected="${ariaSelected}"></button>`;
    $("#edu-page-indicators").append(dot);
  }

  $("#edu-page-indicators .page-dot").on("click", function () {
    eduCurrentPage = parseInt($(this).data("page"));
    updateEduPagination();
  });

  $("#eduPrevBtn").prop("disabled", eduCurrentPage === 1);
  $("#eduNextBtn").prop("disabled", eduCurrentPage === eduTotalPages);
}

// 學習經歷跨頁排序
function sortEducation(order) {
  const allCards = [];
  $("#education .cert-page .row .flex-col").each(function () {
    allCards.push(this);
  });

  allCards.sort(function (a, b) {
    const dateA_str = $(a).find(".cert-date").text().match(/(\d{4}[\/-]\d{2}[\/-]\d{2})/);
    const dateB_str = $(b).find(".cert-date").text().match(/(\d{4}[\/-]\d{2}[\/-]\d{2})/);
    const dateA = dateA_str ? new Date(dateA_str[1].replace(/\//g, "-")) : new Date();
    const dateB = dateB_str ? new Date(dateB_str[1].replace(/\//g, "-")) : new Date();
    return order === "asc" ? dateA - dateB : dateB - dateA;
  });

  const EDU_PER_PAGE = 6;
  eduTotalPages = Math.ceil(allCards.length / EDU_PER_PAGE);

  $("#education .cert-page .row").empty();
  for (let p = 1; p <= eduTotalPages; p++) {
    if ($(`#education .cert-page[data-page="${p}"]`).length === 0) {
      const newPage = `<div class="cert-page" data-page="${p}" style="display:none"><div class="row"></div></div>`;
      $("#edu-pagination-container").append(newPage);
    }
  }

  allCards.forEach(function (card, index) {
    const pageNum = Math.floor(index / EDU_PER_PAGE) + 1;
    $(`#education .cert-page[data-page="${pageNum}"] .row`).append(card);
  });

  eduCurrentPage = 1;
  updateEduPagination();
}

// 證照專用排序
function sortCertifications(order) {
  currentSortOrder = order;
  currentPage = 1;
  renderCertifications();
  updatePagination();
}

// ========================================
// Seminar 區塊功能 - 簡化版
// ========================================

// Seminar 排序功能 - 使用簡單的 CSS order 屬性
function sortSeminars(order) {
  currentSeminarSortOrder = order;
  currentSeminarPage = 1;

  const cardsWithDates = [];
  $("#seminar .flex-col").each(function () {
    const $card = $(this);
    const dateText = $card.find(".cert-date").text();
    const dateMatch = dateText.match(
      /(\d{4})(?:[\/\-](\d{1,2})(?:[\/\-](\d{1,2}))?)?/,
    );
    if (dateMatch) {
      const year = Number(dateMatch[1]);
      const month = dateMatch[2] ? Number(dateMatch[2]) - 1 : 0;
      const day = dateMatch[3] ? Number(dateMatch[3]) : 1;
      cardsWithDates.push({
        element: $card.detach(),
        date: new Date(year, month, day),
      });
    }
  });

  cardsWithDates.sort((a, b) =>
    order === "asc" ? a.date - b.date : b.date - a.date,
  );

  const cardsPerPage = 6;
  $("#seminar .seminar-page").each(function (pageIndex) {
    const $row = $(this).find(".row");
    $row.empty();
    cardsWithDates
      .slice(pageIndex * cardsPerPage, (pageIndex + 1) * cardsPerPage)
      .forEach((item) => $row.append(item.element));
  });

  updateSeminarPagination();
}

// 更新 Seminar 分頁顯示
function updateSeminarPagination() {
  // 簡單切換頁面
  $("#seminar .seminar-page").removeClass("active").hide();
  $(`#seminar .seminar-page[data-page="${currentSeminarPage}"]`)
    .addClass("active")
    .show();

  // 更新分頁指示器
  $("#seminar-page-indicators .page-dot")
    .removeClass("active")
    .attr("aria-selected", "false");
  $(`#seminar-page-indicators .page-dot[data-page="${currentSeminarPage}"]`)
    .addClass("active")
    .attr("aria-selected", "true");

  // 更新按鈕狀態
  $("#seminarPrevBtn").prop("disabled", currentSeminarPage === 1);
  $("#seminarNextBtn").prop(
    "disabled",
    currentSeminarPage === totalSeminarPages,
  );

  // 更新頁碼顯示
  $("#seminarPageJumpInput").val(currentSeminarPage);
  $("#seminarPageJumpInput").attr("max", totalSeminarPages);
  $("#seminarCurrentPageDisplay").text(currentSeminarPage);
  $("#seminarTotalPageDisplay").text(totalSeminarPages);
}

// Seminar 頁數跳轉功能
function jumpToSeminarPage(targetPage) {
  targetPage = parseInt(targetPage);

  if (targetPage < 1 || targetPage > totalSeminarPages || isNaN(targetPage)) {
    $("#seminarPageJumpInput").addClass("error");
    setTimeout(function () {
      $("#seminarPageJumpInput").removeClass("error");
      $("#seminarPageJumpInput").val(currentSeminarPage);
    }, 1000);
    return false;
  }

  if (targetPage !== currentSeminarPage) {
    currentSeminarPage = targetPage;
    updateSeminarPagination();
    return true;
  }
  return false;
}

// 初始化 Seminar 功能
function initSeminarFeatures() {
  // 初始化變數
  currentSeminarPage = 1;
  currentSeminarSortOrder = "desc";
  totalSeminarPages = $("#seminar .seminar-page").length;

  // 初次載入也依日期排序並套用每頁六筆的限制
  sortSeminars(currentSeminarSortOrder);

  // 排序按鈕事件
  $("#seminar .btn-sort").on("click", function () {
    const order = $(this).data("sort");

    $(this)
      .addClass("active")
      .attr("aria-pressed", "true")
      .siblings(".btn-sort")
      .removeClass("active")
      .attr("aria-pressed", "false");

    sortSeminars(order);
  });

  // 上一頁按鈕
  $("#seminarPrevBtn").on("click", function () {
    if (currentSeminarPage > 1) {
      currentSeminarPage--;
      updateSeminarPagination();
    }
  });

  // 下一頁按鈕
  $("#seminarNextBtn").on("click", function () {
    if (currentSeminarPage < totalSeminarPages) {
      currentSeminarPage++;
      updateSeminarPagination();
    }
  });

  // 分頁點擊
  $("#seminar-page-indicators .page-dot").on("click", function () {
    const targetPage = parseInt($(this).data("page"));
    if (targetPage !== currentSeminarPage) {
      currentSeminarPage = targetPage;
      updateSeminarPagination();
    }
  });

  // 頁數跳轉按鈕
  $("#seminarPageJumpBtn").on("click", function () {
    const targetPage = parseInt($("#seminarPageJumpInput").val());
    jumpToSeminarPage(targetPage);
  });

  // Enter 鍵跳轉
  $("#seminarPageJumpInput").on("keypress", function (e) {
    if (e.which === 13) {
      const targetPage = parseInt($(this).val());
      jumpToSeminarPage(targetPage);
    }
  });

  // 輸入驗證
  $("#seminarPageJumpInput").on("input", function () {
    const value = parseInt($(this).val());
    if (value < 1 || value > totalSeminarPages || isNaN(value)) {
      $(this).addClass("invalid");
    } else {
      $(this).removeClass("invalid");
    }
  });
}

// 證照專用排序

// 更新證照總數顯示
function updateCertCount() {
  const totalCount = certifications.length;
  $("#totalCertCount").text(totalCount);
}

// 生成證照卡片HTML
function createCertCard(cert) {
  const titleAttr = cert.title.key ? `data-i18n="${cert.title.key}"` : "";
  const dateAttr = cert.date.key ? `data-i18n="${cert.date.key}"` : "";

  return `
        <div class="col-sm-6 col-md-4 flex-col">
            <div class="cert-card text-center">
                <button type="button" class="btn-card-link" data-bs-toggle="modal" 
                        data-bs-target="#${cert.modalId}" aria-label="查看證照詳情">
                    <img src="${cert.image}" class="cert-img ${cert.imageClass || ""}" alt="${cert.imageAlt || "證照"}" loading="lazy" />
                </button>
                <h4 class="cert-title" ${titleAttr}>${cert.title.default}</h4>
                <p class="cert-date" ${dateAttr}>${cert.date.default}</p>
            </div>
        </div>
    `;
}

// 生成證照Modal
function createCertModal(cert) {
  const titleAttr = cert.title.key ? `data-i18n="${cert.title.key}"` : "";
  const dateAttr = cert.date.key ? `data-i18n="${cert.date.key}"` : "";

  return `
        <div class="modal fade" id="${cert.modalId}" tabindex="-1" 
             aria-labelledby="${cert.modalId}Label" aria-hidden="true">
            <div class="modal-dialog modal-lg modal-dialog-centered">
                <div class="modal-content text-center">
                    <div class="modal-header">
                        <h4 class="modal-title w-100" id="${cert.modalId}Label" ${titleAttr}>
                            ${cert.title.default}
                        </h4>
                        <button type="button" class="btn-close" data-bs-dismiss="modal" 
                                aria-label="關閉"></button>
                    </div>
                    <div class="modal-body">
                        ${cert.verifyUrl ? `<p><a href="${cert.verifyUrl}" target="_blank" rel="noopener noreferrer" data-i18n="certs.verify_certificate">Verify on NVIDIA</a></p>` : ""}
                        ${cert.cropImage
                          ? `<div class="cert-image-crop"><img loading="lazy" src="${cert.image}" alt="${cert.imageAlt}" /></div>`
                          : `<img loading="lazy" src="${cert.image}" alt="證照大圖" style="max-width: 100%; height: auto" />`}
                        <p class="mt-3" ${dateAttr}>${cert.date.default}</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// 渲染證照
function renderCertifications() {
  const query = document.querySelector("#certSearch").value.trim().toLowerCase();
  const words = query.split(/\s+/);
  const sortedCerts = certifications.filter(cert => {
    const names = Object.values(resources).map(({ translation }) =>
      translation.certs[cert.title.key.split(".")[1]]);
    const terms = [cert.title.default, ...names, cert.dateValue, cert.verifyUrl?.split("id=")[1]].join(" ").toLowerCase();
    return words.every(word => terms.includes(word));
  }).sort((a, b) => {
    const dateA = new Date(a.dateValue.replace(/\//g, "-"));
    const dateB = new Date(b.dateValue.replace(/\//g, "-"));
    return currentSortOrder === "asc" ? dateA - dateB : dateB - dateA;
  });

  $("#certifications .cert-page .row").empty();
  $("#certification-modals").empty();

  totalPages = Math.max(1, Math.ceil(sortedCerts.length / 6));
  $("#certResults").text(!sortedCerts.length ? i18next.t("header.empty")
    : query ? sortedCerts.length + " / " + certifications.length : "");
  $("#certifications .cert-pagination-wrapper").toggle(totalPages > 1);

  if (currentPage > totalPages) {
    currentPage = totalPages;
  }
  if (currentPage < 1) {
    currentPage = 1;
  }

  sortedCerts.forEach((cert, index) => {
    const pageNum = Math.floor(index / 6) + 1;
    let targetPage = $(`#certifications .cert-page[data-page="${pageNum}"]`);

    if (targetPage.length === 0) {
      const newPage = `<div class="cert-page" data-page="${pageNum}"><div class="row"></div></div>`;
      $("#certifications .cert-pagination-container").append(newPage);
      targetPage = $(`#certifications .cert-page[data-page="${pageNum}"]`);
    }

    targetPage.find(".row").append(createCertCard(cert));
    $("#certification-modals").append(createCertModal(cert));
  });

  updatePageIndicators();
  translate(document.querySelector("#certifications"));
  translate(document.querySelector("#certification-modals"));
}

// 更新分頁指示器
function updatePageIndicators() {
  $("#certifications .cert-page-indicators").empty();

  for (let i = 1; i <= totalPages; i++) {
    const dotClass = i === currentPage ? "active" : "";
    const ariaSelected = i === currentPage ? "true" : "false";
    const dot = `<button class="page-dot ${dotClass}" data-page="${i}" 
                      role="tab" aria-label="第 ${i} 頁" 
                      aria-selected="${ariaSelected}"></button>`;
    $("#certifications .cert-page-indicators").append(dot);
  }

  $("#certifications .page-dot").on("click", function () {
    const targetPage = parseInt($(this).data("page"));
    jumpToPage(targetPage);
  });
}

// 更新分頁顯示
function updatePagination() {
  $("#certifications .cert-page").removeClass("active").hide();
  $(`#certifications .cert-page[data-page="${currentPage}"]`)
    .addClass("active")
    .show();

  $("#certifications .page-dot")
    .removeClass("active")
    .attr("aria-selected", "false");
  $(`#certifications .page-dot[data-page="${currentPage}"]`)
    .addClass("active")
    .attr("aria-selected", "true");

  $("#certPrevBtn").prop("disabled", currentPage === 1);
  $("#certNextBtn").prop("disabled", currentPage === totalPages);

  $("#pageJumpInput").val(currentPage);
  $("#pageJumpInput").attr("max", totalPages);

  $("#currentPageDisplay").text(currentPage);
  $("#totalPageDisplay").text(totalPages);

}

// 頁數跳轉功能
function jumpToPage(targetPage) {
  targetPage = parseInt(targetPage);

  if (targetPage < 1 || targetPage > totalPages || isNaN(targetPage)) {
    $("#pageJumpInput").addClass("error");
    setTimeout(function () {
      $("#pageJumpInput").removeClass("error");
      $("#pageJumpInput").val(currentPage);
    }, 1000);
    return false;
  }

  if (targetPage !== currentPage) {
    currentPage = targetPage;
    updatePagination();
    return true;
  }
  return false;
}

// 初始化專案分頁功能
function initProjectPagination() {

  const projectsPerPage = 6;
  const totalProjects = enhancedProjectsData.length;
  totalProjectPages = Math.ceil(totalProjects / projectsPerPage);

  const projectCountElement = document.getElementById("totalProjectCount");
  if (projectCountElement) {
    projectCountElement.textContent = totalProjects;
  }

  const projectPrevBtn = document.getElementById("projectPrevBtn");
  const projectNextBtn = document.getElementById("projectNextBtn");

  // 上一頁按鈕
  if (projectPrevBtn) {
    projectPrevBtn.addEventListener("click", () => {
      if (currentProjectPage > 1) {
        showProjectPage(currentProjectPage - 1);
      }
    });
  }

  // 下一頁按鈕
  if (projectNextBtn) {
    projectNextBtn.addEventListener("click", () => {
      if (currentProjectPage < totalProjectPages) {
        showProjectPage(currentProjectPage + 1);
      }
    });
  }

  // 頁數跳轉
  const projectPageJumpBtn = document.getElementById("projectPageJumpBtn");
  const projectPageJumpInput = document.getElementById("projectPageJumpInput");

  if (projectPageJumpBtn && projectPageJumpInput) {
    projectPageJumpInput.max = totalProjectPages;

    projectPageJumpBtn.addEventListener("click", () => {
      const targetPage = parseInt(projectPageJumpInput.value);
      if (targetPage >= 1 && targetPage <= totalProjectPages) {
        showProjectPage(targetPage);
        projectPageJumpInput.classList.remove("error");
      } else {
        projectPageJumpInput.classList.add("error");
        setTimeout(() => {
          projectPageJumpInput.classList.remove("error");
        }, 500);
      }
    });

    projectPageJumpInput.addEventListener("keypress", (e) => {
      if (e.key === "Enter") {
        projectPageJumpBtn.click();
      }
    });
  }

  console.log(
    `✅ 專案分頁初始化完成：${totalProjects} 個專案，${totalProjectPages} 頁`,
  );
}

// ========================================
// 🚀 統一的滾動導覽列效果
// ========================================

// 滾動進度條功能
function initNavigation() {
  const nav = document.querySelector("#mainNavbar");
  const menu = document.querySelector("#navbarCollapse");
  const links = [...nav.querySelectorAll(".nav-link")];
  const sections = links.map(link => document.querySelector(link.hash));
  const indicator = document.querySelector(".scroll-indicator");
  let queued = false;
  let active;
  function refresh() {
    queued = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    const position = nav.offsetHeight + 65;
    const index = scrollY >= max - 2 ? links.length - 1 :
      sections.findLastIndex(section => section.getBoundingClientRect().top <= position);
    indicator.style.width = (100 * scrollY / Math.max(max, 1)) + "%";
    if (index === active) return;
    active = index;
    links.forEach((link, i) => {
      link.classList.toggle("active", i === index);
      if (i === index) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  function schedule() {
    if (!queued) requestAnimationFrame(refresh);
    queued = true;
  }
  window.addEventListener("scroll", schedule, { passive: true });
  new ResizeObserver(schedule).observe(document.body);
  function closeMenu() {
    bootstrap.Collapse.getInstance(menu)?.hide();
  }
  nav.addEventListener("click", event => {
    if (event.target.closest("a, .language-switcher button")) closeMenu();
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.classList.contains("show")) {
      closeMenu();
      nav.querySelector(".navbar-toggler").focus();
    }
  });
  document.addEventListener("click", event => {
    if (!nav.contains(event.target) && menu.classList.contains("show")) closeMenu();
  });
  refresh();
}

function sortEnhancedProjects(sortType = "yearDesc") {

  const sortedProjects = [...enhancedProjectsData].sort(
    enhancedSortOptions[sortType],
  );
  renderEnhancedProjects(sortedProjects);

  // 重新初始化分頁（如果需要）
  updateProjectPagination();
}

// 在 main.js 中更新 renderEnhancedProjects 函數
function renderEnhancedProjects(projects) {
  const projectContainer = document.querySelector("#projectsContainer");
  if (!projectContainer) {
    console.warn("⚠️ 找不到專案容器");
    return;
  }

  // 🆕 清空所有分頁容器
  const allPages = document.querySelectorAll("#recentworks .project-page");
  allPages.forEach((page) => {
    const container = page.querySelector(".row");
    if (container) {
      container.innerHTML = "";
    }
  });

  // 清空主容器
  projectContainer.innerHTML = "";

  // 🆕 計算總頁數
  const projectsPerPage = 6;
  const totalPages = Math.ceil(projects.length / projectsPerPage);

  // 🆕 確保有足夠的分頁容器
  const paginationContainer = document.querySelector(
    "#recentworks .project-pagination-container",
  );
  if (paginationContainer) {
    // 移除多餘的頁面
    const existingPages = paginationContainer.querySelectorAll(".project-page");
    existingPages.forEach((page, index) => {
      if (index >= totalPages) {
        page.remove();
      }
    });

    // 添加缺少的頁面
    for (let i = existingPages.length; i < totalPages; i++) {
      const newPage = document.createElement("div");
      newPage.className = "project-page";
      newPage.dataset.page = i + 1;
      newPage.style.display = "none";
      newPage.setAttribute("role", "tabpanel");
      newPage.setAttribute("aria-label", `專案第${i + 1}頁`);

      const row = document.createElement("div");
      row.className = "row";
      row.classList.add("project-grid");
      newPage.appendChild(row);

      paginationContainer.insertBefore(
        newPage,
        paginationContainer.querySelector(".project-pagination-wrapper"),
      );
    }
  }

  // 🆕 渲染專案到對應的頁面
  projects.forEach((project, index) => {
    const pageNumber = Math.floor(index / projectsPerPage) + 1;
    const targetPage = document.querySelector(
      `#recentworks .project-page[data-page="${pageNumber}"]`,
    );

    if (!targetPage) {
      console.warn(`⚠️ 找不到第 ${pageNumber} 頁容器`);
      return;
    }

    const targetContainer = targetPage.querySelector(".row");
    if (!targetContainer) {
      console.warn(`⚠️ 第 ${pageNumber} 頁沒有 row 容器`);
      return;
    }

    const techTags = project.tech
      .map((tech) => `<span class="tech-tag">${tech}</span>`)
      .join("");

    if (project.isService) {
      targetContainer.insertAdjacentHTML("beforeend", `
        <div class="col-12 col-md-4">
          <article class="project-card enhanced-project-card government campus-project-card">
            <a href="${project.link}" target="_blank" rel="noopener noreferrer" aria-label="${project.title}">
              <div class="project-img campus-project-cover ${project.category}">
                <i class="fas ${project.category === "platform" ? "fa-brain" : "fa-comments"}" aria-hidden="true"></i>
                <span>${project.title}</span>
                <div class="project-overlay"><span class="more">VISIT SITE →</span></div>
              </div>
              <div class="content-area">
                <h4 class="project-title">${project.title} <i class="fas fa-external-link-alt external-link-indicator" aria-hidden="true"></i></h4>
                <div class="subtitle" data-i18n="projects.${project.id}_description">${project.description}</div>
                <div class="tech-tags">${techTags}</div>
                <div class="project-meta">
                  <span class="year-badge">📅 ${project.year}</span>
                  <span class="external-badge" data-i18n="projects.service_status">服務中</span>
                  <span class="external-badge">${project.domain}</span>
                </div>
              </div>
            </a>
            <div class="campus-project-footer">
              <a href="https://ai4x.ntpu.edu.tw/" target="_blank" rel="noopener noreferrer" aria-label="AI4X">AI4X <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
      `);
      return;
    }

    const linkAttributes = project.isExternal
      ? `href="${project.link}" target="_blank" rel="noopener noreferrer"`
      : `href="${project.link}"`;

    const externalIcon = project.isExternal
      ? '<i class="fas fa-external-link-alt external-link-indicator"></i>'
      : "";

    const projectHTML = `
      <div class="col-12 col-md-4">
        <div class="project-card enhanced-project-card ${project.category}" 
             data-category="${project.category}" 
             data-importance="${project.importance}"
             data-year="${project.year}"
             style="animation-delay: ${(index % projectsPerPage) * 0.1}s">
          <a ${linkAttributes} aria-label="查看${project.title}詳情">
            <div class="project-img">
              <img src="${project.image}" alt="${project.title}" loading="lazy" />
              <div class="project-overlay">
                <span class="more">
                  ${project.isExternal ? "VISIT SITE →" : "SEE DETAILS →"}
                  ${externalIcon}
                </span>
              </div>
            </div>
            <div class="content-area">
              <h4 class="project-title">
                ${project.title}
                ${externalIcon}
              </h4>
              ${
                project.subtitle
                  ? `<div class="subtitle">${project.subtitle}</div>`
                  : ""
              }
              <div class="tech-tags">${techTags}</div>
              <div class="project-meta">
                <span class="year-badge">📅 ${project.year}</span>
                ${project.isExternal ? '<span class="external-badge" data-i18n="projects.external">外部連結</span>' : ""}
              </div>
            </div>
          </a>
        </div>
      </div>
    `;

    targetContainer.insertAdjacentHTML("beforeend", projectHTML);
  });

  // 更新專案總數
  updateEnhancedProjectCount();

  // 🆕 更新分頁指示器
  updateProjectPaginationIndicators(totalPages);

  // 🆕 顯示第一頁
  showProjectPage(1);

  translate(document.querySelector("#recentworks"));
}
// 🆕 更新專案分頁指示器
function updateProjectPaginationIndicators(totalPages) {
  const indicatorsContainer = document.querySelector(
    "#recentworks .cert-page-indicators",
  );
  if (!indicatorsContainer) return;

  // 清空現有指示器
  indicatorsContainer.innerHTML = "";

  // 創建新的指示器
  for (let i = 1; i <= totalPages; i++) {
    const dot = document.createElement("button");
    dot.className = `page-dot ${i === 1 ? "active" : ""}`;
    dot.dataset.page = i;
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `第${i}頁`);
    dot.setAttribute("aria-selected", i === 1 ? "true" : "false");

    dot.addEventListener("click", () => {
      showProjectPage(i);
    });

    indicatorsContainer.appendChild(dot);
  }

  // 更新總頁數顯示
  const totalPageDisplay = document.getElementById("projectTotalPageDisplay");
  if (totalPageDisplay) {
    totalPageDisplay.textContent = totalPages;
  }

  // 更新按鈕狀態
  updateProjectNavigationButtons(totalPages);

}

// 🆕 顯示指定專案頁面
function showProjectPage(pageNumber) {
  const projectPages = document.querySelectorAll("#recentworks .project-page");
  const totalPages = projectPages.length;

  projectPages.forEach((pageElement) => {
    const pageNum = parseInt(pageElement.dataset.page);
    if (pageNum === pageNumber) {
      pageElement.classList.add("active");
      pageElement.style.display = "block";
      pageElement.style.opacity = "1";
      pageElement.style.transform = "translateX(0)";
    } else {
      pageElement.classList.remove("active");
      pageElement.style.display = "none";
      pageElement.style.opacity = "0";
    }
  });

  // 更新分頁指示器
  const pageDots = document.querySelectorAll("#recentworks .page-dot");
  pageDots.forEach((dot) => {
    const dotPage = parseInt(dot.dataset.page);
    if (dotPage === pageNumber) {
      dot.classList.add("active");
      dot.setAttribute("aria-selected", "true");
    } else {
      dot.classList.remove("active");
      dot.setAttribute("aria-selected", "false");
    }
  });

  // 更新按鈕狀態
  const prevBtn = document.getElementById("projectPrevBtn");
  const nextBtn = document.getElementById("projectNextBtn");

  if (prevBtn) {
    prevBtn.disabled = pageNumber === 1;
    prevBtn.style.display = totalPages > 1 ? "flex" : "none";
  }
  if (nextBtn) {
    nextBtn.disabled = pageNumber === totalPages;
    nextBtn.style.display = totalPages > 1 ? "flex" : "none";
  }

  // 更新頁碼顯示
  const currentPageDisplay = document.getElementById(
    "projectCurrentPageDisplay",
  );
  if (currentPageDisplay) {
    currentPageDisplay.textContent = pageNumber;
  }

  currentProjectPage = pageNumber;

}

// 🆕 更新專案導航按鈕
function updateProjectNavigationButtons(totalPages) {
  const prevBtn = document.getElementById("projectPrevBtn");
  const nextBtn = document.getElementById("projectNextBtn");
  const pageJumpWrapper = document.querySelector(
    "#recentworks .page-jump-wrapper",
  );

  if (totalPages <= 1) {
    if (prevBtn) prevBtn.style.display = "none";
    if (nextBtn) nextBtn.style.display = "none";
    if (pageJumpWrapper) pageJumpWrapper.style.display = "none";
  } else {
    if (prevBtn) prevBtn.style.display = "flex";
    if (nextBtn) nextBtn.style.display = "flex";
    if (pageJumpWrapper) pageJumpWrapper.style.display = "flex";
  }
}

// 更新專案總數
function updateEnhancedProjectCount() {
  const countElement = document.getElementById("totalProjectCount");
  if (countElement) {
    countElement.textContent = enhancedProjectsData.length;
  }
}

// 更新專案分頁功能
function updateProjectPagination() {
  const projectsPerPage = 6;
  const totalProjects = enhancedProjectsData.length;
  const newTotalPages = Math.ceil(totalProjects / projectsPerPage);

  // 更新全域變數
  totalProjectPages = newTotalPages;

  // 如果當前頁數超過總頁數，回到第一頁
  if (currentProjectPage > totalProjectPages) {
    currentProjectPage = 1;
  }

  // 顯示/隱藏分頁控制
  const projectPrevBtn = document.getElementById("projectPrevBtn");
  const projectNextBtn = document.getElementById("projectNextBtn");
  const projectPageIndicators = document.querySelector(
    "#recentworks .cert-page-indicators",
  );
  const projectPageJumpWrapper = document.querySelector(
    "#recentworks .page-jump-wrapper",
  );

  if (totalProjectPages <= 1) {
    if (projectNextBtn) projectNextBtn.style.display = "none";
    if (projectPrevBtn) projectPrevBtn.style.display = "none";
    if (projectPageJumpWrapper) projectPageJumpWrapper.style.display = "none";

    // 只顯示第一個點
    const pageDots = projectPageIndicators?.querySelectorAll(".page-dot");
    if (pageDots) {
      pageDots.forEach((dot, index) => {
        if (index === 0) {
          dot.style.display = "block";
          dot.classList.add("active");
        } else {
          dot.style.display = "none";
        }
      });
    }
  } else {
    if (projectNextBtn) projectNextBtn.style.display = "block";
    if (projectPrevBtn) projectPrevBtn.style.display = "block";
    if (projectPageJumpWrapper) projectPageJumpWrapper.style.display = "block";
  }

  console.log(
    `📊 專案分頁更新：總共 ${totalProjects} 個專案，${totalProjectPages} 頁`,
  );
}

// 初始化增強版專案排序系統
function initEnhancedProjectSorting() {

  // 檢查是否在專案頁面
  const projectSection = document.getElementById("recentworks");
  if (!projectSection) {

    return;
  }

  // 綁定排序選擇器事件
  const sortSelect = document.getElementById("projectSortSelect");
  let initialSort = "yearDesc";
  if (sortSelect) {
    // 移除舊的事件監聽器
    sortSelect.removeEventListener("change", handleProjectSortChange);

    // 添加新的事件監聽器
    sortSelect.addEventListener("change", handleProjectSortChange);

    // 讀取用戶偏好排序
    const savedSort =
      localStorage.getItem("projectSortPreference") || "yearDesc";
    if (Object.hasOwn(enhancedSortOptions, savedSort)) initialSort = savedSort;
    sortSelect.value = initialSort;
  }

  // 依使用者上次選擇初始化排序
  sortEnhancedProjects(initialSort);

}

// 處理排序變更的函數
function handleProjectSortChange() {
  const sortType = this.value;
  sortEnhancedProjects(sortType);

  // 儲存用戶偏好
  localStorage.setItem("projectSortPreference", sortType);
}

// 課程學期切換功能
function initCourseSemesterSwitching() {
  const coursesSection = document.getElementById("courses");
  if (!coursesSection) {

    return;
  }

  const semesterBtns = coursesSection.querySelectorAll(".semester-btn");
  const semesterContents = coursesSection.querySelectorAll(".semester-content");

  semesterBtns.forEach((btn) => {
    btn.addEventListener("click", function () {
      const semester = this.dataset.semester;

      // 更新按鈕狀態
      semesterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-pressed", "false");
      });
      this.classList.add("active");
      this.setAttribute("aria-pressed", "true");

      // 切換內容
      semesterContents.forEach((content) => {
        content.classList.remove("active");
      });

      const targetContent = coursesSection.querySelector(
        `[data-semester="${semester}"].semester-content`,
      );
      if (targetContent) {
        targetContent.classList.add("active");
      }
    });
  });

}

// 處理課程圖片載入錯誤
function initCourseImageErrorHandling() {
  const courseImages = document.querySelectorAll(".course-img");
  courseImages.forEach((img) => {
    img.addEventListener("error", function () {

      // 如果圖片載入失敗，使用漸層背景和文字
      this.style.background = "linear-gradient(135deg, #4f46e5, #6366f1)";
      this.style.display = "flex";
      this.style.alignItems = "center";
      this.style.justifyContent = "center";
      this.style.color = "white";
      this.style.fontSize = "2rem";
      this.style.fontWeight = "bold";
      this.style.textShadow = "0 2px 4px rgba(0,0,0,0.5)";

      if (this.src.includes("appetaiwan")) {
        this.innerHTML = "appetAIwan";
      } else if (this.src.includes("novapet")) {
        this.innerHTML = "NovaPet";
      } else {
        this.innerHTML = "課程";
      }
    });
  });

}

// ========================================
// 🎉 主要初始化函數
// ========================================

// Only translation strings bundled with this site may contain markup.
function translate(root) {
  root.querySelectorAll("[data-i18n]").forEach(element => {
    const key = element.dataset.i18n;
    if (!i18next.exists(key)) return;
    const text = i18next.t(key);
    if (text.includes("<")) element.innerHTML = text;
    else element.textContent = text;
  });
}

function updateCountdown() {
  const remaining = new Date("2026-12-31T23:59:59+08:00") - Date.now();
  document.querySelector(".milestone").hidden = remaining <= 0;
  const days = Math.ceil(remaining / 86400000);
  document.querySelector("#days-left").textContent = i18next.language === "zh"
    ? "剩 " + days + " 天" : days + (days === 1 ? " day left" : " days left");
}

function applyLanguage() {
  const zh = i18next.language === "zh";
  document.documentElement.lang = zh ? "zh-TW" : "en";
  translate(document);
  $("#btn-zh").attr("aria-pressed", String(zh));
  $("#btn-en").attr("aria-pressed", String(!zh));
  const placeholder = i18next.t("header.search");
  $("#certSearch").attr({ placeholder, "aria-label": placeholder });
  if ($("#certSearch").val()) {
    renderCertifications();
    updatePagination();
  }
  updateCountdown();
}

$(document).ready(function () {
  i18next.init({
    lng: localStorage.getItem("siteLanguage") === "zh" ? "zh" : "en",
    resources,
    interpolation: { escapeValue: false },
  });
  applyLanguage();
  setInterval(updateCountdown, 60000);
  $("#btn-en, #btn-zh").on("click", function () {
    const lang = this.id.slice(4);
    localStorage.setItem("siteLanguage", lang);
    i18next.changeLanguage(lang, applyLanguage);
  });
  $("#certSearch").on("input", () => {
    currentPage = 1;
    renderCertifications();
    updatePagination();
  });
  $("#education .btn-sort, #certifications .btn-sort").on("click", function () {
    $(this).addClass("active").attr("aria-pressed", "true")
      .siblings(".btn-sort").removeClass("active").attr("aria-pressed", "false");
    const sort = this.closest("section").id === "education" ? sortEducation : sortCertifications;
    sort(this.dataset.sort);
  });

  // 初始化證照功能
  currentSortOrder = "desc";
  renderCertifications();
  updateCertCount();

  // ========================================
  // 3.5. Seminar 功能初始化 - 新增
  // ========================================
  initSeminarFeatures();

  // 證照分頁事件處理
  $("#certPrevBtn").on("click", function () {
    if (currentPage > 1) {
      currentPage--;
      updatePagination();
    }
  });

  $("#certNextBtn").on("click", function () {
    if (currentPage < totalPages) {
      currentPage++;
      updatePagination();
    }
  });

  // 頁數跳轉功能
  $("#pageJumpBtn").on("click", function () {
    const targetPage = parseInt($("#pageJumpInput").val());
    jumpToPage(targetPage);
  });

  $("#pageJumpInput").on("keypress", function (e) {
    if (e.which === 13) {
      const targetPage = parseInt($(this).val());
      jumpToPage(targetPage);
    }
  });

  $("#pageJumpInput").on("input", function () {
    const value = parseInt($(this).val());
    if (value < 1 || value > totalPages || isNaN(value)) {
      $(this).addClass("invalid");
    } else {
      $(this).removeClass("invalid");
    }
  });

  // 初始化課程學期切換功能
  initCourseSemesterSwitching();

  // 初始化課程圖片錯誤處理
  initCourseImageErrorHandling();

  // ========================================
  // 5. 其他功能初始化
  // ========================================

  $(".btn-sort[data-sort=desc]").addClass("active").attr("aria-pressed", "true");

  // 初始化分頁
  updatePagination();

  // 初始化學習經歷分頁
  sortEducation("desc");

  $("#eduPrevBtn").on("click", function () {
    if (eduCurrentPage > 1) {
      eduCurrentPage--;
      updateEduPagination();
    }
  });

  $("#eduNextBtn").on("click", function () {
    if (eduCurrentPage < eduTotalPages) {
      eduCurrentPage++;
      updateEduPagination();
    }
  });

  // 初始化專案分頁
  if (document.getElementById("recentworks")) {
    initProjectPagination();
  }

  // ========================================
  initEnhancedProjectSorting();
  initNavigation();

  // Keep the new page in view even when its cards are shorter than the previous page.
  document.querySelectorAll("#main section").forEach(section => {
    const list = section.querySelector(".cert-pagination-container, .seminar-pagination-container, .project-pagination-container");
    if (!list) return;
    section.addEventListener("click", event => {
      const control = event.target.closest(".cert-nav-btn, .page-dot, #pageJumpBtn, #seminarPageJumpBtn");
      if (!control) return;
      const before = list.querySelector(".active[data-page]");
      requestAnimationFrame(() => {
        if (before !== list.querySelector(".active[data-page]") && list.getBoundingClientRect().top < 75) {
          list.scrollIntoView({ block: "start" });
        }
      });
    }, true);
  });
  const target = document.getElementById(location.hash.slice(1));
  if (target) target.scrollIntoView({ behavior: "instant" });
});
