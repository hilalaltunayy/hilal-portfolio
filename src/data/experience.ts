import type { ExperienceItem } from "@/types";

export const experienceItems: ExperienceItem[] = [
  {
    company: "Roketsan",
    companyUrl: "https://www.roketsan.com.tr/tr",
    area: {
      tr: "Füze Modelleme ve Simülasyon Sistemleri",
      en: "Missile Modelling and Simulation Systems",
    },
    role: {
      tr: "İkinci Yaz Stajı · Modelleme ve Simülasyon",
      en: "Second Summer Internship · Modelling and Simulation",
    },
    summary: {
      tr: "Yeni nesil füze modelleme ve simülasyon çalışmaları kapsamında; hareket simülasyonları, senaryo verilerinin işlenmesi ve ASI kayıtlarının SIMDIS uyumlu çıktılara dönüştürülmesi üzerine çalıştım. C++ ile geliştirilen projede veri okuma-yazma mimarisi, senaryo modelleme, sorgulama, analiz raporları ve hatalı kayıtların yönetimi gibi mühendislik süreçlerinde görev aldım.",
      en: "Within next-generation missile modelling and simulation work, I focused on movement simulations, scenario-data processing and converting ASI records into SIMDIS-compatible outputs. In the C++ project, I contributed to reader-writer architecture, scenario modelling, querying, analytical reporting and the handling of malformed records.",
    },
    bullets: [
      {
        tr: "Hareket simülasyonları, senaryo analizi ve veri dönüşüm akışları üzerinde çalıştım.",
        en: "Worked on movement simulation, scenario analysis and data-conversion flows.",
      },
      {
        tr: "ASI, SIMDIS, ASAM, RPR FOM ve TOML bağlamlarında mühendislik katkısı sağladım.",
        en: "Contributed across ASI, SIMDIS, ASAM, RPR FOM and TOML-related engineering work.",
      },
      {
        tr: "Gizli veri ve kısıtlı teknik detaylar paylaşılmadan teknik raporlama ve doğruluk süreçlerine odaklandım.",
        en: "Focused on technical reporting and correctness without exposing confidential data or restricted technical details.",
      },
    ],
    technologies: [
      "C++",
      "Missile Modelling",
      "Movement Simulation",
      "ASI",
      "SIMDIS",
      "ASAM",
      "RPR FOM",
      "TOML",
    ],
  },
  {
    company: "CND Studio · Nasirus",
    companyUrl: "https://nasirus.com/",
    area: {
      tr: "Web Platformları · E-Ticaret · Dijital Yayın Sistemleri",
      en: "Web Platforms · E-Commerce · Digital Publishing Systems",
    },
    role: {
      tr: "Part-Time Yazılım Geliştirme",
      en: "Part-Time Software Development",
    },
    summary: {
      tr: "Part-time yazılım geliştirme sürecinde web siteleri, e-ticaret altyapıları ve dijital yayın platformlarının geliştirilmesinde görev aldım. Kullanıcı ve yönetim arayüzleri, içerik süreçleri, veritabanı destekli iş akışları ve farklı platform ihtiyaçlarının çalışan yazılım çözümlerine dönüştürülmesi üzerinde çalıştım.",
      en: "During part-time software development work, I contributed to the development of websites, e-commerce infrastructures and digital publishing platforms. I worked on user and administration interfaces, content processes, database-backed workflows and turning different platform needs into working software solutions.",
    },
    bullets: [
      {
        tr: "Kullanıcı ve yönetim arayüzleri ile içerik odaklı platform akışları üzerinde çalıştım.",
        en: "Worked on user and administration interfaces together with content-oriented platform workflows.",
      },
      {
        tr: "Web, e-ticaret ve dijital yayın ihtiyaçlarını veritabanı destekli yazılım çözümlerine dönüştürdüm.",
        en: "Translated web, e-commerce and digital-publishing needs into database-backed software solutions.",
      },
      {
        tr: "Bunun yanında yapay zekâ otomasyonu, alan bilgisi tabanları, vektör veritabanları ve araç kullanan akıllı ajan yapıları üzerine teknik çalışmalar yürüttüm.",
        en: "In parallel, I carried out technical work around AI automation, domain knowledge bases, vector databases and tool-using intelligent agent structures.",
      },
    ],
    technologies: [
      "Web Development",
      "E-Commerce Platforms",
      "Publishing Platforms",
      "Database-Backed Workflows",
      "AI Automation",
      "Vector Databases",
      "Domain Knowledge Bases",
      "GitNexus",
    ],
  },
  {
    company: "Aymos Automation",
    companyUrl: "https://aymos.com/",
    area: {
      tr: "PLC · Makine Sağlığı · Endüstriyel Veri Analizi",
      en: "PLC · Machine Health · Industrial Data Analysis",
    },
    role: {
      tr: "Birinci Yaz Stajı · Endüstriyel Otomasyon",
      en: "First Summer Internship · Industrial Automation",
    },
    summary: {
      tr: "Endüstriyel otomasyon ortamında PLC tabanlı sistemler ve makine verileri üzerine çalıştım. Makine davranışlarının izlenmesi, anlamlı anomalilerin tespit edilmesi, ekipman sağlığının makine öğrenmesiyle tahmin edilmesi ve bakım önerilerinin operasyonel alarm akışlarına dönüştürülmesi amacıyla bir makine sağlığı ve alarm sistemi geliştirdim.",
      en: "I worked on PLC-based systems and machine data in an industrial automation environment. I developed a machine-health and alarm system to monitor machine behaviour, detect meaningful anomalies, estimate equipment health with machine learning and turn maintenance recommendations into operational alarm workflows.",
    },
    bullets: [
      {
        tr: "PLC verileri, makine sağlığı değerlendirmesi ve kestirimci bakım yönü üzerinde çalıştım.",
        en: "Worked on PLC data, machine-health evaluation and the predictive-maintenance direction.",
      },
      {
        tr: "Anomali tespiti, veri görselleştirme ve operasyonel alarm akışlarını bir araya getirdim.",
        en: "Connected anomaly detection, data visualisation and operational alarm workflows.",
      },
      {
        tr: "Python, C#, Scikit-learn ve Matplotlib ile analitik geliştirme süreçlerine katkı sağladım.",
        en: "Contributed to analytical development using Python, C#, Scikit-learn and Matplotlib.",
      },
    ],
    technologies: [
      "PLC",
      "Industrial Automation",
      "Python",
      "C#",
      "Machine Learning",
      "Scikit-learn",
      "Matplotlib",
      "Anomaly Detection",
    ],
  },
  {
    company: "Arslan Bilgisayar ve Siber Güvenlik",
    companyUrl: "https://www.abayi.net/",
    area: {
      tr: "Donanım · Sunucu Sistemleri · Ağ ve Teknik Destek",
      en: "Hardware · Server Systems · Networking and Technical Support",
    },
    role: {
      tr: "İlk Gönüllü Teknik Deneyim",
      en: "First Voluntary Technical Experience",
    },
    summary: {
      tr: "İlk gönüllü teknik deneyimimde bilgisayar ve elektronik kart donanımları, arıza tespiti ve teknik onarım süreçleri üzerine çalıştım. Sunucu kurulumları, ağ bağlantıları, router ve switch yapılandırmaları, erişim noktaları, uzaktan bağlantıyla sorun giderme ve son kullanıcı teknik desteği gibi alanlarda uygulamalı deneyim kazandım.",
      en: "During my first voluntary technical experience, I worked with computer and electronic-board hardware, fault diagnosis and repair processes. I gained hands-on experience in server installation, network connectivity, router and switch configuration, access points, remote troubleshooting and end-user technical support.",
    },
    bullets: [
      {
        tr: "Bilgisayar donanımı, elektronik kartlar ve arıza tespiti süreçlerinde uygulamalı deneyim kazandım.",
        en: "Gained hands-on experience with computer hardware, electronic boards and fault-diagnosis processes.",
      },
      {
        tr: "Sunucu kurulumları, ağ bağlantıları ve router-switch yapılandırmalarında görev aldım.",
        en: "Worked on server installation, network connectivity and router-switch configuration.",
      },
      {
        tr: "Uzaktan destek, sorun giderme ve son kullanıcı teknik desteği alanlarında pratik deneyim edindim.",
        en: "Built practical experience in remote support, troubleshooting and end-user technical support.",
      },
    ],
    technologies: [
      "Computer Hardware",
      "Electronic Boards",
      "Fault Diagnosis",
      "Technical Repair",
      "Server Installation",
      "Networking",
      "Routers",
      "Switches",
    ],
  },
];
