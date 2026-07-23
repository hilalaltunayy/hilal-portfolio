import type { Project } from "@/types";

export const projects: Project[] = [
  {
    slug: "world-model",
    featured: true,
    index: "01",
    title: "Partial-Observation World Model",
    shortSummary: {
      tr: "Kısıtlı yerel gözlem altında durum temsili, gelecek durum tahmini ve karar verme yönü araştıran world-model çalışması.",
      en: "An ongoing world-model effort exploring state representation, future-state prediction and decision-making under limited local observation.",
    },
    description: {
      tr: "Grid-world ortamında kısmi yerel gözlem, hareket eden gözlemci ve dinamik ajanlar üzerinden ilerleyen araştırma yönü.",
      en: "A research direction built around a grid-world environment with partial local observation, observer movement and dynamic agents.",
    },
    yearOrStatus: {
      tr: "Geliştirme aşamasında",
      en: "In development",
    },
    area: {
      tr: "Yapay Zekâ · World Models · Kısmi Gözlemlenebilirlik",
      en: "Artificial Intelligence · World Models · Partial Observability",
    },
    status: {
      tr: "Aktif geliştirme",
      en: "Active development",
    },
    problem: {
      tr: "Sınırlı yerel gözlemlerle çalışan bir sistem, ortamın tam durumuna doğrudan erişemez. Bu proje; kısmi gözlemlerden çevresel dinamiklerin ve gelecekteki durumların nasıl modellenebileceğini araştırıyor.",
      en: "A system operating with limited local observations cannot directly access the full environment state. The project explores how environmental dynamics and future states can be modelled from partial observations.",
    },
    contribution: {
      tr: "• Grid-world ortam mimarisi\n• Yerel gözlem tasarımı\n• Gözlemci hareket mantığı\n• Scripted dynamic agents\n• Çok kanallı local-view temsili\n• Pygame görselleştirmesi\n• Encoder–GRU–decoder world-model planlaması\n• Test altyapısı",
      en: "• Grid-world environment architecture\n• Local observation design\n• Observer movement logic\n• Scripted dynamic agents\n• Multi-channel local-view representation\n• Pygame visualisation\n• Encoder–GRU–decoder world-model planning\n• Test infrastructure",
    },
    engineeringDecisions: {
      tr: "• Kısmi gözlemlenebilirlik\n• Durum temsili\n• Zamansal dinamikler\n• Gelecek durum tahmini\n• Pekiştirmeli öğrenme entegrasyonu yönü\n• Belirsizlik altında akıllı karar verme",
      en: "• Partial observability\n• State representation\n• Temporal dynamics\n• Future-state prediction\n• Reinforcement-learning integration direction\n• Intelligent decision-making under uncertainty",
    },
    technologies: [
      "Python",
      "NumPy",
      "PyTorch",
      "Pygame",
      "Pytest",
      "GRU",
      "Reinforcement Learning",
    ],
    tools: [
      "Grid-world environment",
      "Partial local observation",
      "Multi-channel local view",
      "Future-state prediction",
    ],
    recognition: {
      tr: "Eğitim süreci, nihai tahmin başarısı ve RL entegrasyonu henüz tamamlanmadı.",
      en: "Training, final predictive performance and RL integration are not yet complete.",
    },
    visualKind: "world-model",
  },
  {
    slug: "asi-simdis",
    featured: true,
    index: "02",
    title: "ASI to SIMDIS Converter",
    shortSummary: {
      tr: "Harekât senaryolarında kullanılmak üzere, Roketsan bünyesinde yapısal ASI kayıtlarını SIMDIS simülatörü uyumlu çıktılara dönüştüren ve istenilen sorgulamaların gerçekleştirilmesini sağlayan senaryo odaklı veri hattı.",
      en: "A scenario-oriented data pipeline developed at Roketsan for operational scenarios, converting structured ASI records into SIMDIS-compatible outputs while supporting targeted querying and analysis.",
    },
    description: {
      tr: "Roketsan bağlamında geliştirilen bu dönüşüm hattı; yapısal ASI kayıtlarını operasyonel senaryolarda kullanılabilecek SIMDIS uyumlu çıktılara dönüştürür ve senaryo odaklı sorgulama/analiz akışını destekler.",
      en: "Developed in the Roketsan context, this conversion pipeline transforms structured ASI records into SIMDIS-compatible outputs for operational scenarios and supports scenario-oriented querying and analysis.",
    },
    yearOrStatus: {
      tr: "Profesyonel mühendislik çalışması",
      en: "Professional engineering work",
    },
    area: {
      tr: "Füze Modellemesi · Simülasyon · Veri Dönüşümü",
      en: "Missile Modelling · Simulation · Data Conversion",
    },
    status: {
      tr: "Roketsan bünyesinde geliştirildi",
      en: "Developed at Roketsan",
    },
    problem: {
      tr: "ASI verisini güvenilir biçimde okuyup senaryo modeli üzerinden SIMDIS uyumlu çıktı ve teknik rapor üretmek.",
      en: "Reading ASI data reliably and producing SIMDIS-compatible outputs and technical reports through a scenario model.",
    },
    contribution: {
      tr: "Structured parsing, scenario model, reader/writer architecture, malformed record handling ve rapor üretimi üzerine çalışma.",
      en: "Worked on structured parsing, scenario modelling, reader-writer architecture, malformed record handling and report generation.",
    },
    engineeringDecisions: {
      tr: "Okuma-yazma katmanları ayrıştırıldı, bozuk kayıtlar dönüşümü durdurmadan işaretlenecek şekilde ele alındı ve çıktı SIMDIS uyumluluğu üzerinden doğrulandı.",
      en: "Reader and writer layers were separated, malformed records were handled without stopping the conversion flow, and output was validated against SIMDIS compatibility.",
    },
    technologies: ["C++", "MSYS2", "SIMDIS", "ASI", "ASAM", "RPR FOM", "TOML"],
    tools: [
      "Structured ASI parsing",
      "Scenario model",
      "Report generation",
      "Visual Studio Code",
    ],
    recognition: {
      tr: "Gizli veri ve kısıtlı teknik detaylar bilinçli olarak paylaşılmıyor.",
      en: "Confidential data and restricted technical details are intentionally omitted.",
    },
    visualKind: "asi-simdis",
  },
  {
    slug: "irec-telemetry",
    featured: true,
    index: "03",
    title: "IREC Avionics and Telemetry",
    shortSummary: {
      tr: "Yarışma koşullarında; roket aviyonikleri, telemetri, sensör sistemleri ve yer kontrol/yer istasyonu iletişimini bütünleşik biçimde ele alan çok disiplinli takım çalışması.",
      en: "A multidisciplinary competition project integrating rocket avionics, telemetry, sensor systems and ground-control/ground-station communication as one coordinated system.",
    },
    description: {
      tr: "Yarışma bağlamında; roket sistemleri, telemetri akışı, sensör verisi ve yer istasyonu iletişimini birlikte ele alan koordineli donanım-yazılım çalışması.",
      en: "A coordinated hardware-software effort in a competition context, bringing together rocket systems, telemetry flow, sensor data and ground-station communication.",
    },
    yearOrStatus: {
      tr: "Finalist takım çalışması",
      en: "Finalist team project",
    },
    area: {
      tr: "Aviyonik · Telemetri · Sensör Sistemleri · Yer İstasyonu",
      en: "Avionics · Telemetry · Sensor Systems · Ground Station",
    },
    status: {
      tr: "Finalist ve yarışma derecesi elde eden ekip",
      en: "Finalist team with competition placement",
    },
    problem: {
      tr: "Roket uçuşu boyunca güvenilir telemetri, sensör takibi ve yer istasyonu iletişimi sağlamak.",
      en: "Maintaining reliable telemetry, sensor tracking and ground-station communication throughout rocket flight.",
    },
    contribution: {
      tr: "Telemetri akışı, sensör takibi, yer istasyonu iletişimi, uçuş güvenliği ve çok disiplinli takım koordinasyonu içinde görev alma.",
      en: "Contributed across telemetry flow, sensor tracking, ground-station communication, flight safety and multidisciplinary team coordination.",
    },
    engineeringDecisions: {
      tr: "Yer istasyonu görünürlüğü, veri sürekliliği ve uçuş güvenliği birlikte ele alınarak donanım-yazılım koordinasyonu önceliklendirildi.",
      en: "Ground-station visibility, data continuity and flight safety were handled together, with hardware-software coordination kept as a priority.",
    },
    technologies: [
      "Rocket avionics",
      "Telemetry",
      "Sensor tracking",
      "Ground station",
      "Flight safety",
      "Team engineering",
    ],
    tools: [
      "Telemetry pulses",
      "Ground-station communication",
      "Sensor packets",
      "Flight operations",
    ],
    recognition: {
      tr: "Finalist statüsü ve yarışma derecesi var; kesin sıra burada bilinçli olarak belirtilmiyor.",
      en: "The team reached finalist status and a competition placement; the exact rank is intentionally not stated here.",
    },
    visualKind: "irec-telemetry",
  },
  {
    slug: "plc-machine-health",
    featured: false,
    index: "04",
    title: {
      tr: "Endüstriyel PLC Makine Sağlığı ve Alarm Sistemi",
      en: "Industrial PLC Machine Health and Alarm System",
    },
    shortSummary: {
      tr: "PLC tabanlı endüstriyel makine verilerini analiz eden; anlamlı anomalileri tespit eden, makine öğrenmesiyle ekipman sağlığını tahmin eden ve bakım önerilerini operasyonel alarm akışına dönüştüren izleme sistemi.",
      en: "A monitoring system that analyzes PLC-based industrial machine data, detects meaningful anomalies, predicts equipment health using machine learning, and converts maintenance recommendations into operational alarm workflows.",
    },
    description: {
      tr: "PLC verisi, sağlık tahmini ve bakım önerilerini aynı izleme katmanında birleştiren endüstriyel makine analizi çalışması.",
      en: "An industrial machine analysis project combining PLC data, health prediction and maintenance recommendations within one monitoring layer.",
    },
    yearOrStatus: {
      tr: "Endüstriyel yazılım çalışması",
      en: "Industrial software work",
    },
    area: {
      tr: "Endüstriyel Yazılım · Makine Sağlığı · Kestirimci Bakım",
      en: "Industrial Software · Machine Health · Predictive Maintenance",
    },
    status: {
      tr: "Genişletilebilir proje kaydı",
      en: "Expandable project record",
    },
    problem: {
      tr: "Endüstriyel makinelerden gelen sürekli veriler içerisinde gerçek arızaya veya sağlık bozulmasına işaret eden durumların manuel olarak fark edilmesi güçtür. Sistem; gereksiz alarmları azaltırken anlamlı anomalileri ve olası sağlık problemlerini erken aşamada belirlemeyi amaçlar.",
      en: "Within continuous industrial machine data, it is difficult to manually notice the conditions that truly indicate faults or health degradation. The system aims to reduce unnecessary alarms while identifying meaningful anomalies and potential health issues at an early stage.",
    },
    contribution: {
      tr: "• PLC data processing\n• Data cleaning and preprocessing\n• Anomaly detection logic\n• Machine-health prediction\n• Machine-learning model development\n• Health-score or health-state evaluation\n• Maintenance recommendation generation\n• Operational alarm workflow design\n• Data visualization",
      en: "• PLC data processing\n• Data cleaning and preprocessing\n• Anomaly detection logic\n• Machine-health prediction\n• Machine-learning model development\n• Health-score or health-state evaluation\n• Maintenance recommendation generation\n• Operational alarm workflow design\n• Data visualization",
    },
    engineeringDecisions: {
      tr: "• Industrial monitoring\n• Predictive maintenance\n• Machine health\n• Anomaly detection\n• Time-series analysis\n• Machine learning\n• Alarm management\n• Decision support",
      en: "• Industrial monitoring\n• Predictive maintenance\n• Machine health\n• Anomaly detection\n• Time-series analysis\n• Machine learning\n• Alarm management\n• Decision support",
    },
    technologies: [
      "C#",
      "Python",
      "PLC",
      "Data Monitoring",
      "Alarm Logic",
      "Anomaly Detection",
      "Matplotlib",
      "Scikit-learn",
    ],
    tools: [
      "Machine-health prediction",
      "Maintenance recommendation generation",
      "Operational alarm workflows",
    ],
    visualKind: "pi-alarm",
  },
  {
    slug: "ecommerce-platform",
    featured: false,
    index: "05",
    title: {
      tr: "E-Ticaret Yönetim Platformu",
      en: "E-Commerce Management Platform",
    },
    shortSummary: {
      tr: "Ürün, kategori, sipariş, kullanıcı ve yönetim süreçlerini veritabanı destekli bir mimariyle bir araya getiren; kullanıcıların kendi e-ticaret sitelerini tasarlayabildiği modüler ve kapsamlı bir e-ticaret yönetim platformu.",
      en: "A modular and comprehensive e-commerce management platform that combines product, category, order, user and administrative workflows through a database-backed architecture while allowing users to design their own online stores.",
    },
    description: {
      tr: "Ürün ve sipariş operasyonlarını yönetim odaklı bir arayüz ve sunucu tarafı iş mantığıyla birleştiren full-stack yapı.",
      en: "A full-stack structure combining product and order operations with an administration-focused interface and server-side business logic.",
    },
    yearOrStatus: {
      tr: "Full-stack yazılım projesi",
      en: "Full-stack software project",
    },
    area: {
      tr: "Full-Stack Web Geliştirme · Yönetim · Veritabanı Sistemleri",
      en: "Full-Stack Web Development · Administration · Database Systems",
    },
    status: {
      tr: "Kapsamlı yönetim platformu",
      en: "Comprehensive management platform",
    },
    problem: {
      tr: "Standart e-ticaret uygulamaları çoğunlukla önceden belirlenmiş tek bir mağaza yapısı sunar ve kullanıcıların kendi mağazalarını tasarlama, içeriklerini zamanlama ve operasyonlarını ayrıntılı biçimde takip etme imkânlarını sınırlar. Proje; farklı kullanıcıların kendi e-ticaret sitelerini oluşturabildiği, sayfa ve içerik yapılarını özelleştirebildiği, yayın zamanlarını planlayabildiği ve tüm ticari süreçleri kapsamlı bir yönetim panelinden takip edebildiği modüler bir platform oluşturmayı amaçlar.",
      en: "Conventional e-commerce applications generally provide a predefined store structure and offer limited control over store design, content scheduling and operational tracking. This project addresses that limitation by enabling users to create and customize their own online stores, schedule pages and content for publication, and manage commercial operations through a comprehensive administrative platform.",
    },
    contribution: {
      tr: "• Kullanıcıların kendi e-ticaret sitelerini oluşturabilmesini sağlayan modüler yapı\n• Mağaza, sayfa ve içerik tasarlama süreçleri\n• Sayfa ve içerikler için zamanlanmış yayınlama sistemi\n• Ürün ve kategori yönetimi\n• Kullanıcı ve yetkilendirme süreçleri\n• Sipariş ve operasyon takibi\n• Veritabanı destekli iş mantığı\n• Kapsamlı yönetim paneli\n• Gösterge panelleri, filtreler ve sorgulama mekanizmaları\n• Yönetim süreçlerinin tek merkezden izlenebilmesi\n• Responsive kullanıcı ve yönetim arayüzleri",
      en: "• A modular structure that enables users to create their own online stores\n• Store, page and content design workflows\n• A scheduled publishing system for pages and content\n• Product and category management\n• User and authorization workflows\n• Order and operational tracking\n• Database-backed business logic\n• A comprehensive administrative dashboard\n• Dashboards, filters and query mechanisms\n• Centralized visibility over management processes\n• Responsive user and administration interfaces",
    },
    engineeringDecisions: {
      tr: "• Modüler mağaza oluşturma mimarisi\n• Dinamik sayfa ve içerik yönetimi\n• Zamanlanmış yayınlama\n• Rol ve yetki yönetimi\n• Veri tabanı modelleme\n• Yönetim paneli ve takip mekanizmaları\n• Filtreleme ve sorgulama sistemleri\n• Sunucu taraflı iş kuralları\n• Responsive web arayüzleri",
      en: "• Modular store-creation architecture\n• Dynamic page and content management\n• Scheduled publishing\n• Role and permission management\n• Database modelling\n• Administration dashboards and tracking mechanisms\n• Filtering and query systems\n• Server-side business rules\n• Responsive web interfaces",
    },
    technologies: ["PHP", "CodeIgniter", "MySQL", "HTML", "CSS", "JavaScript"],
    tools: [
      "Administrative dashboard",
      "Product and category management",
      "User management",
      "Order workflows",
      "Server-side business logic",
      "Responsive interface",
    ],
    visualKind: "ecommerce",
  },
  {
    slug: "ev-charging",
    featured: false,
    index: "06",
    title: {
      tr: "Yapay Zekâ Destekli Elektrikli Araç Rota ve Şarj Optimizasyonu",
      en: "AI-Powered EV Route and Charging Optimization",
    },
    shortSummary: {
      tr: "Elektrikli araç ve kullanıcı profiline göre enerji ihtiyacını tahmin eden; uzun yolculuklarda uygun şarj noktalarını, mola tercihlerini ve istasyon uygunluk durumlarını değerlendirerek kişiselleştirilmiş rota oluşturan yapay zekâ destekli optimizasyon sistemi.",
      en: "An AI-powered optimization system that estimates energy requirements from vehicle and user profiles and generates personalized long-distance routes by evaluating charging points, stop preferences and station availability.",
    },
    description: {
      tr: "Batarya güvenliği, yolculuk süresi ve kullanıcı tercihlerini birlikte ele alan kişiselleştirilmiş EV rota ve şarj planlama çalışması.",
      en: "A personalized EV route and charging-planning effort that balances battery safety, journey duration and user preferences.",
    },
    yearOrStatus: {
      tr: "Yapay zekâ destekli mobilite projesi",
      en: "AI-assisted mobility project",
    },
    area: {
      tr: "Akıllı Mobilite · Rota Optimizasyonu · Şarj Planlama",
      en: "Intelligent Mobility · Route Optimization · Charging Planning",
    },
    status: {
      tr: "Geliştirme Aşamasında",
      en: "In Development",
    },
    problem: {
      tr: "Elektrikli araçlarla yapılan uzun yolculuklarda en kısa rota her zaman en uygun rota değildir. Aracın batarya kapasitesi, mevcut şarj seviyesi, enerji tüketimi, menzili ve şarj süresi dikkate alınmadığında kullanıcı yolculuk sırasında menzil riski, gereksiz bekleme veya uygun olmayan şarj istasyonu seçimiyle karşılaşabilir. Ayrıca kullanıcıların kafe, dinlenme alanı veya pansiyon gibi kişisel mola tercihleri geleneksel rota sistemlerinde çoğunlukla enerji planlamasıyla birlikte değerlendirilmez.",
      en: "In long-distance EV travel, the shortest route is not always the most suitable one. When battery capacity, current charge level, energy consumption, range and charging duration are not considered together, the user can face range risk, unnecessary waiting or an unsuitable charging-station choice during the journey. In addition, personal stop preferences such as cafes, rest areas or accommodation are rarely evaluated together with energy planning in conventional route systems.",
    },
    objective: {
      tr: "Araca özgü teknik bilgiler, mevcut batarya durumu, tahmini enerji tüketimi, şarj istasyonlarının konumu ve uygunluk bilgileri ile kullanıcının mola tercihlerini birlikte değerlendirerek güvenli, uygulanabilir ve kişiselleştirilmiş bir seyahat rotası oluşturmak.",
      en: "To generate a safe, practical and personalized travel route by evaluating vehicle-specific technical data, the current battery state, estimated energy consumption, charging-station location and availability information together with the user’s stop preferences.",
    },
    vehicleProfile: {
      tr: "• Araç modeli\n• Batarya kapasitesi\n• Mevcut şarj seviyesi\n• Tahmini menzil\n• Ortalama enerji tüketimi\n• Desteklenen şarj türleri\n• Şarj hızı\n• Kullanıcının güvenli minimum batarya tercihi\n\nBu alanlar, sistem girdileri ve geliştirme hedefleri olarak ele alınıyor; tüm üretici entegrasyonlarının tamamlandığı iddia edilmiyor.",
      en: "• Vehicle model\n• Battery capacity\n• Current charge level\n• Estimated range\n• Average energy consumption\n• Supported charging types\n• Charging speed\n• User-defined minimum safety charge\n\nThese inputs are treated as system inputs and development targets; the project does not claim that every manufacturer integration is already complete.",
    },
    routeLogic: {
      tr: "• Planlanan yolculuk mesafesini analiz etme\n• Aracın ne zaman ve nerede şarj gerektireceğini tahmin etme\n• Olası rotalar üzerindeki uyumlu şarj istasyonlarını belirleme\n• Müsaitlik bilgisi olduğunda istasyon durumunu dikkate alma\n• Veri mevcutsa müsait, kullanımda ve rezervasyonlu istasyonları ayırt etme\n• Şarj ve bekleme sürelerini tahmin etme\n• Enerji güvenliği ve toplam yolculuk süresine göre rota oluşturma\n• Kullanıcı tercihleri değiştiğinde rotayı yeniden hesaplama\n• İstasyon koşulları değiştiğinde yeniden optimize etme",
      en: "• Analyze the planned travel distance\n• Estimate when and where the vehicle will require charging\n• Identify compatible charging stations along possible routes\n• Consider station availability when that information is available\n• Distinguish between available, occupied and reserved stations when data exists\n• Estimate charging and waiting times\n• Generate a route based on energy safety and overall journey duration\n• Recalculate the route when user preferences change\n• Re-optimize when station conditions change",
    },
    preferenceFilters: {
      tr: "• Kafe\n• Restoran\n• Dinlenme alanı\n• Pansiyon veya konaklama\n• Market\n• Tuvalet\n• Belirli şarj ağı tercihi\n• Minimum istasyon uygunluk seviyesi\n• Maksimum kabul edilebilir bekleme süresi\n\nKullanıcı; kafe, dinlenme alanı veya konaklama gibi ihtiyaçlarını belirttiğinde sistem yalnızca şarj ihtiyacına göre değil, yolculuk deneyimini etkileyen bu tercihlere göre de rotayı yeniden optimize eder.",
      en: "• Cafe\n• Restaurant\n• Rest area\n• Accommodation or lodging\n• Market\n• Restroom\n• Preferred charging network\n• Minimum acceptable station-availability level\n• Maximum acceptable waiting time\n\nWhen the user specifies needs such as a cafe, rest area or accommodation, the system re-optimizes the route not only around charging demand but also around the preferences that shape the travel experience.",
    },
    stationAvailability: {
      tr: "Canlı veya güncellenebilir veri kaynaklarıyla entegrasyon sağlandığında sistemin, yakındaki şarj noktalarının müsait, kullanımda veya rezervasyonlu durumlarını göstermesi hedeflenmektedir. Yakın istasyonlar, konnektör uyumluluğu, mevcut şarj noktası sayısı, rota üzerindeki konumu ve veri bulunduğunda tahmini bekleme süresi de bu görünümün bir parçası olarak planlanmaktadır.",
      en: "When integration with live or refreshable data sources is available, the system is intended to show whether nearby charging points are available, occupied or reserved. Nearby stations, connector compatibility, available charging points, distance from the current or planned route and estimated waiting time when data exists are planned as part of this view.",
    },
    aiDirection: {
      tr: "• Machine Learning\n• Deep Learning\n• Reinforcement Learning\n• Energy-consumption prediction\n• Route optimization\n• User-preference modelling\n• Charging-demand estimation\n• Dynamic decision-making\n• Multi-objective optimization\n• Model training and evaluation\n\nMakine öğrenmesi ve derin öğrenme yönü; enerji tüketimini tahmin etmek, geçmiş yolculuk ve araç verilerinden öğrenmek, şarj gereksinimini öngörmek ve veri mevcut olduğunda bekleme ya da yol koşullarını modellemek için planlanıyor. Pekiştirmeli öğrenme ise sıralı rota kararları, şarj durağı seçimi ve seyahat süresi, batarya güvenliği ile kullanıcı tercihleri arasındaki dengenin değişen koşullara göre uyarlanması için aktif geliştirme yönü olarak ele alınıyor.",
      en: "• Machine Learning\n• Deep Learning\n• Reinforcement Learning\n• Energy-consumption prediction\n• Route optimization\n• User-preference modelling\n• Charging-demand estimation\n• Dynamic decision-making\n• Multi-objective optimization\n• Model training and evaluation\n\nThe machine-learning and deep-learning direction is planned around estimating energy consumption, learning from historical journey and vehicle data, predicting charging requirements and modelling waiting or travel conditions when data is available. Reinforcement learning is treated as an active development direction for sequential route decisions, charging-stop selection and balancing travel time, battery safety and user preferences as conditions change.",
    },
    contribution: {
      tr: "• Proje fikri ve sistem gereksinimlerinin oluşturulması\n• Kişiselleştirilmiş araç profilinin tasarlanması\n• Enerji ihtiyacı ve şarj gereksinimi modelinin planlanması\n• Çok kriterli rota optimizasyonu yaklaşımı\n• Kullanıcı tercih filtrelerinin sisteme dahil edilmesi\n• Şarj istasyonu uygunluk ve rezervasyon durumlarının modellenmesi\n• Makine öğrenmesi, derin öğrenme ve pekiştirmeli öğrenme yönünün tasarlanması\n• Model eğitim ve değerlendirme sürecinin planlanması\n• Mobil uygulama mimarisi ve kullanıcı akışlarının tasarlanması",
      en: "• Defining the project concept and system requirements\n• Designing the personalized vehicle profile\n• Planning the energy-demand and charging-requirement model\n• Framing the multi-criteria route-optimization approach\n• Integrating user-preference filters into the system\n• Modelling charging-station availability and reservation states\n• Designing the machine-learning, deep-learning and reinforcement-learning direction\n• Planning the model-training and evaluation process\n• Designing the mobile-application architecture and user flows",
    },
    engineeringDecisions: {
      tr: "• Kişiselleştirilmiş araç ve kullanıcı profili\n• Enerji tüketimi tahmini\n• Şarj ihtiyacı tahmini\n• Dinamik rota planlama\n• Çok kriterli optimizasyon\n• Coğrafi konum ve harita verileri\n• Şarj istasyonu uygunluk modeli\n• Tercih tabanlı rota yeniden hesaplama\n• Yapay zekâ model eğitimi\n• Mobil uygulama hedefi",
      en: "• Personalized vehicle and user profile\n• Energy-consumption estimation\n• Charging-demand estimation\n• Dynamic route planning\n• Multi-criteria optimization\n• Geospatial location and map data\n• Charging-station availability model\n• Preference-based route recalculation\n• AI model training\n• Mobile application target",
    },
    technologies: [
      "Artificial Intelligence",
      "Machine Learning",
      "Deep Learning",
      "Reinforcement Learning",
      "Route Optimization",
      "EV",
      "Charging Stations",
      "Geospatial Data",
      "Mobile Application",
      "Predictive Modelling",
    ],
    tools: [
      "Vehicle profile modelling",
      "Charging-demand estimation",
      "Preference-aware route planning",
    ],
    visualKind: "ev-charging",
  },
  {
    slug: "digital-twin-autonomous",
    featured: false,
    index: "07",
    title: "Digital Twin and Autonomous Systems Work",
    shortSummary: {
      tr: "Dijital ikiz ve otonom sistemler kesişiminde büyüyen mühendislik ve araştırma çalışmaları.",
      en: "An evolving engineering and research body of work at the intersection of digital twin and autonomous systems.",
    },
    description: {
      tr: "Tek bir bitmiş ürün gibi değil, teknik çerçevesi büyüyen araştırma odaklı çalışma alanı olarak ele alınıyor.",
      en: "Presented as a growing research-oriented technical area rather than a single finished product.",
    },
    yearOrStatus: {
      tr: "Araştırma odaklı çalışma alanı",
      en: "Research-oriented workstream",
    },
    area: {
      tr: "Dijital İkiz · Otonom Sistemler · Araştırma",
      en: "Digital Twin · Autonomous Systems · Research",
    },
    status: {
      tr: "Teknik detaylar kademeli olarak genişletilecek",
      en: "Technical details will be expanded gradually",
    },
    problem: {
      tr: "Fiziksel sistem davranışı ile dijital temsil ve karar döngülerini aynı çatı altında düşünmek.",
      en: "Reasoning about physical system behaviour, digital representation and decision loops together.",
    },
    contribution: {
      tr: "Araştırma yönü, sistem kurgusu ve ileride detaylandırılacak mühendislik alanlarını merkezileştirme.",
      en: "Brings together the research direction, system framing and engineering areas to be detailed later.",
    },
    engineeringDecisions: {
      tr: "Bitmiş ürün iddiası yerine araştırma kapsamı ve genişleyebilir teknik çerçeve öne çıkarıldı.",
      en: "The focus stays on research scope and an extensible technical frame rather than claiming a finished product.",
    },
    technologies: ["Digital Twin", "Autonomous Systems"],
    tools: ["Research framing", "System modelling", "Future media slots"],
    visualKind: "digital-twin",
  },
];
