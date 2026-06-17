import { EducationItem, ExperienceItem, SkillItem, ProjectItem } from './types';

export const personalData = {
  name: "Higha Giza Abdilhaq",
  title: "Information Systems Student",
  university: "Universitas Muhammadiyah Jember",
  major: {
    id: "Sistem Informasi (S1) - Angkatan 2025",
    en: "Bachelor of Information Systems - Class of 2025"
  },
  birthInfo: {
    id: "Denpasar, 18 Januari 2007",
    en: "Denpasar, January 18, 2007"
  },
  address: "Jln. Balai Desa Soekorno, Dusun Kandang Rejo, Umbulsari, Jember, Jawa Timur",
  phone: "087861700985",
  email: "gizaabdilhaq@gmail.com",
  bio: {
    id: "Saya adalah mahasiswa Program Studi Sistem Informasi di Universitas Muhammadiyah Jember angkatan 2025. Memiliki latar belakang kepemimpinan yang kuat sejak masa sekolah melalui keterlibatan aktif dalam OSIS, saya menggabungkan kemampuan administratif, komunikasi, dan organisasi dengan ketertarikan mendalam pada teknologi informasi, analisis sistem, dan manajemen database. Saya berdedikasi untuk mengembangkan solusi digital yang efisien dan memberikan dampak positif bagi organisasi.",
    en: "I am an Information Systems undergraduate student at Universitas Muhammadiyah Jember, Class of 2025. Possessing a strong leadership background developed through active involvement in the Student Council (OSIS), I combine administrative, communication, and organizational capabilities with a deep interest in information technology, systems analysis, and database management. I am dedicated to developing efficient digital solutions that bring positive impacts to organizations."
  },
  stats: [
    { label: { id: "Tahun Akademik", en: "Academic Year" }, value: "2025+" },
    { label: { id: "Pengalaman OSIS", en: "OSIS Experience" }, value: "2 Periode" },
    { label: { id: "Proyek Sistem", en: "System Projects" }, value: "5+" },
    { label: { id: "Sertifikasi/Matkul", en: "Key Subjects" }, value: "12+" }
  ]
};

export const educationData: EducationItem[] = [
  {
    id: "univ",
    institution: {
      id: "Universitas Muhammadiyah Jember",
      en: "Muhammadiyah University of Jember"
    },
    degree: {
      id: "S1 Sistem Informasi (Angkatan 2025)",
      en: "Bachelor of Information Systems (Class of 2025)"
    },
    period: "2025 - Sekarang",
    location: "Jember, Jawa Timur",
    details: {
      id: [
        "Mendalami fondasi pemrograman komputer, arsitektur enterprise, analitika data, dan manajemen basis data.",
        "Aktif dalam diskusi riset teknologi informasi dan kolaborasi pengembangan solusi sistem bisnis.",
        "Mempelajari bagaimana jembatan antara kebutuhan bisnis dengan implementasi perangkat lunak dapat dirancang dengan efisien."
      ],
      en: [
        "Deeply studying computer programming foundations, enterprise architecture, data analytics, and database management.",
        "Actively participating in information technology research discussions and collaborative business system development.",
        "Learning how the bridge between business needs and software implementations can be designed efficiently."
      ]
    }
  },
  {
    id: "sma",
    institution: {
      id: "SMA Negeri Umbulsari",
      en: "Umbulsari State Senior High School"
    },
    degree: {
      id: "Sekolah Menengah Atas (MIPA)",
      en: "Senior High School (Natural Sciences)"
    },
    period: "2022 - 2025",
    location: "Jember, Jawa Timur",
    details: {
      id: [
        "Lulus dengan capaian akademik yang sangat baik di bidang Matematika dan Ilmu Pengetahuan Alam.",
        "Dipercaya memegang posisi sentral di Organisasi Siswa Intra Sekolah (OSIS) selama dua periode kepengurusan berturut-turut.",
        "Mengasah keterampilan kepemimpinan, manajemen waktu, kerja tim, dan penulisan dokumen administratif resmi."
      ],
      en: [
        "Graduated with excellent academic achievements in Mathematics and Natural Sciences.",
        "Trusted with pivotal core positions in the Student Council (OSIS) for two consecutive management periods.",
        "Sharpened skills in leadership, time management, teamwork, and official administrative document draft writing."
      ]
    }
  },
  {
    id: "smp",
    institution: {
      id: "MTS Raden Rahmat",
      en: "Raden Rahmat Islamic Junior High School"
    },
    degree: {
      id: "Sekolah Menengah Pertama",
      en: "Junior High School"
    },
    period: "2019 - 2022",
    location: "Jember, Jawa Timur",
    details: {
      id: [
        "Membangun fondasi karakter kepemimpinan, disiplin diri yang tinggi, dan nilai-nilai moral keagamaan.",
        "Aktif berpartisipasi dalam berbagai kompetisi antar-sekolah dan kegiatan sosial kemasyarakatan."
      ],
      en: [
        "Built foundations of leadership character, high self-discipline, and religious moral values.",
        "Actively participated in various inter-school competitions and community social outreach events."
      ]
    }
  },
  {
    id: "sd",
    institution: {
      id: "SD Pelangi Dharma Nusantara",
      en: "Pelangi Dharma Nusantara Primary School"
    },
    degree: {
      id: "Sekolah Dasar",
      en: "Primary Education"
    },
    period: "2013 - 2019",
    location: "Denpasar, Bali",
    details: {
      id: [
        "Memulai pendidikan dasar di Denpasar, Bali, tumbuh dalam lingkungan yang multikultural dan dinamis.",
        "Mengembangkan minat awal pada sains, matematika dasar, dan pengenalan komputer."
      ],
      en: [
        "Began primary education in Denpasar, Bali, growing up in a multicultural and dynamic environment.",
        "Developed early interests in science, basic mathematics, and computer concepts."
      ]
    }
  }
];

export const experienceData: ExperienceItem[] = [
  {
    id: "osis-2",
    role: {
      id: "Sekretaris Umum OSIS",
      en: "General Secretary of Student Council"
    },
    organization: "OSIS SMA Negeri Umbulsari",
    period: "Periode 2",
    location: "Umbulsari, Jember",
    achievements: {
      id: [
        "Bertanggung jawab penuh atas pengelolaan seluruh sistem administrasi, korespondensi surat, proposal, dan arsip data OSIS.",
        "Mengoordinasikan agenda rapat berkala, penyusunan notulen, dan pelaporan evaluasi kegiatan untuk seluruh program sekolah.",
        "Menjadi jembatan komunikasi birokrasi antara pengurus OSIS dengan Kepala Sekolah dan dewan guru pembina.",
        "Sukses menyusun proposal dan memfasilitasi administrasi 10+ acara besar berskala sekolah, termasuk bazar seni dan turnamen olahraga."
      ],
      en: [
        "Held full responsibility over the administration systems, official letter correspondences, project proposals, and data archives.",
        "Coordinated standard periodic meeting agendas, drafted minutes, and compiled activity evaluation reports for all school programs.",
        "Acted as the official bureaucratic communication bridge between the student board, the Principal, and supervising teachers.",
        "Successfully drafted and facilitated the administrative framework for 10+ school-wide events, including arts festivals and sports tournaments."
      ]
    }
  },
  {
    id: "osis-1",
    role: {
      id: "SEKBID 5 (Seksi Bidang Pembinaan Demokrasi & Hak Asasi Manusia)",
      en: "SEKBID 5 (Section Chief of Democratic Education & Human Rights)"
    },
    organization: "OSIS SMA Negeri Umbulsari",
    period: "Periode 1",
    location: "Umbulsari, Jember",
    achievements: {
      id: [
        "Memimpin divisi yang berfokus pada pendidikan politik, pembinaan hak asasi manusia, kepemimpinan demokratis, dan bela negara.",
        "Menggagas dan mengorganisir Latihan Dasar Kepemimpinan Siswa (LDKS) yang produktif untuk melatih calon pengurus masa depan.",
        "Menyelenggarakan simulasi pemilihan ketua OSIS secara demokratis ala Pemilu Nasional, meningkatkan partisipasi hak suara siswa hingga 95%.",
        "Mengkampanyekan program kepekaan sosial, anti-bullying, dan toleransi antar umat beragama serta keberagaman latar budaya siswa."
      ],
      en: [
        "Led a section division focused on political education, basic human rights, democratic leadership, and nation-building concepts.",
        "Pioneered and organized highly productive Student Leadership Basic Training (LDKS) to groom upcoming student leaders.",
        "Organized mock democratic student council elections mimicking National Elections, raising student voter turnout to 95%.",
        "Actively campaigned for social empathy programs, anti-bullying policies, and intercultural tolerance among diverse backgrounds."
      ]
    }
  }
];

export const skillCategories: SkillItem[] = [
  {
    category: {
      id: "Kompetensi Sistem Informasi",
      en: "Information Systems Competencies"
    },
    skills: [
      { name: "Analisis & Desain Sistem", level: 85, icon: "Cpu" },
      { name: "Manajemen Basis Data", level: 80, icon: "Database" },
      { name: "Manajemen Proyek TI", level: 75, icon: "Briefcase" },
      { name: "Desain UI/UX & Wireframing", level: 78, icon: "Layers" }
    ]
  },
  {
    category: {
      id: "Keahlian Teknis & Digital",
      en: "Technical & Web Skills"
    },
    skills: [
      { name: "Web Programming (HTML, CSS, JS)", level: 80, icon: "Code" },
      { name: "React & Tailwind CSS", level: 70, icon: "Zap" },
      { name: "SQL (MySQL / PostgreSQL)", level: 75, icon: "Terminal" },
      { name: "Microsoft Office & Cloud Workspace", level: 90, icon: "FileText" }
    ]
  },
  {
    category: {
      id: "Kecakapan Interpersonal (Soft Skills)",
      en: "Interpersonal & Leadership"
    },
    skills: [
      { name: "Kepemimpinan (Leadership)", level: 90, icon: "Users" },
      { name: "Administrasi & Dokumentasi", level: 92, icon: "Folder" },
      { name: "Komunikasi Publik", level: 85, icon: "Volume2" },
      { name: "Penyelesaian Masalah (Problem Solving)", level: 82, icon: "Lightbulb" }
    ]
  }
];

export const academicProjects: ProjectItem[] = [
  {
    id: "proj-1",
    title: "Sistem Informasi Manajemen OSIS (SIMOS)",
    description: {
      id: "Rancangan cetak biru sistem informasi berbasis web khusus untuk mendokumentasikan arsip surat menyurat, agenda rapat, dan kas keuangan OSIS secara transparan.",
      en: "A comprehensive blueprint design of a web-based information system tailored for archiving letters, meeting history, and student council treasury reports transparently."
    },
    tags: ["Analisis Sistem", "Basis Data", "Administrative UI"],
    category: "System Design",
    role: "Lead Systems Analyst & Product Designer"
  },
  {
    id: "proj-2",
    title: "Database Relasional Inventaris Laboratorium Komputer",
    description: {
      id: "Pemodelan skema database fisik dan logis (ERD) lengkap dengan query optimal untuk melacak aset keras, sistem operasi, status perawatan, dan peminjaman perangkat laboratorium.",
      en: "Entity-Relationship model and physical database schema design crafted with optimized queries to track physical hardware assets, OS licensing, maintenance schedules, and device logs."
    },
    tags: ["PostgreSQL", "Database Schema", "Entity-Relationship Model"],
    category: "Database Engineering",
    role: "Database Designer"
  },
  {
    id: "proj-3",
    title: "Portal Informasi Mahasiswa Terpadu",
    description: {
      id: "Eksplorasi antarmuka portal studi yang ramah pengguna, berfokus pada kemudahan akses rencana studi (KRS), grafik indeks prestasi (IPK), dan papan pengumuman fakultas.",
      en: "A highly intuitive mock-up exploration of a student web portal, prioritizing seamless access to study planning cards (KRS), GPA analytics graphics, and department boards."
    },
    tags: ["UI/UX Design", "Figma", "Tailwind CSS"],
    category: "UI/UX & Frontend",
    role: "Frontend Specialist"
  }
];
