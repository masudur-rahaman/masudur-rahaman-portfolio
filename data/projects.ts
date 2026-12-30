export interface Project {
  title: {
    en: string;
    bn: string;
  };
  desc: {
    en: string;
    bn: string;
  };
  tech: string[];
  github?: string;
  confidential: boolean;
  tagline: {
    en: string;
    bn: string;
  };
}

export const projects: Project[] = [
  {
    title: {
      en: "Multi-Level White Label Platform",
      bn: "মাল্টি-লেভেল হোয়াইট লেবেল প্ল্যাটফর্ম",
    },
    desc: {
      en: "Architected and implemented a 7-tier hierarchical backend system with advanced wallet distribution logic, automated balance settlement engine and strict role-based access control.",
      bn: "৭-স্তরের হায়ারারকিক্যাল ব্যাকএন্ড সিস্টেম তৈরি করেছি যেখানে উন্নত ওয়ালেট ডিস্ট্রিবিউশন লজিক, অটোমেটেড ব্যালেন্স সেটেলমেন্ট এবং কঠোর রোল-বেসড অ্যাক্সেস কন্ট্রোল রয়েছে।",
    },
    tech: ["Node.js", "SQL", "Redis", "RBAC", "JWT"],
    confidential: true,
    tagline: {
      en: "Secure • Scalable • Enterprise Architecture",
      bn: "নিরাপদ • স্কেলযোগ্য • এন্টারপ্রাইজ আর্কিটেকচার",
    },
  },

  {
    title: {
      en: "Payment Gateway Integration Engine",
      bn: "পেমেন্ট গেটওয়ে ইন্টিগ্রেশন ইঞ্জিন",
    },
    desc: {
      en: "Designed a secure transaction validation pipeline with automated wallet credit/debit processing and failure-safe reconciliation handling.",
      bn: "নিরাপদ ট্রানজ্যাকশন ভ্যালিডেশন সিস্টেম তৈরি করেছি যেখানে অটোমেটেড ওয়ালেট ক্রেডিট/ডেবিট ও নিরাপদ রিকনসিলিয়েশন ব্যবস্থা রয়েছে।",
    },
    tech: ["Node.js", "Payment Gateway", "SQL"],
    confidential: true,
    tagline: {
      en: "Secure Transactions • Automated Settlement • Reliable",
      bn: "নিরাপদ লেনদেন • অটোমেটেড সেটেলমেন্ট • নির্ভরযোগ্য",
    },
  },

  {
    title: {
      en: "Lottery & Gaming Backend Systems",
      bn: "লটারি ও গেমিং ব্যাকএন্ড সিস্টেম",
    },
    desc: {
      en: "High-concurrency lottery engine with cron-based automation, real-time wallet settlement and scalable draw processing architecture.",
      bn: "উচ্চ-কনকারেন্সি লটারি ইঞ্জিন যেখানে ক্রন-ভিত্তিক অটোমেশন, রিয়েল-টাইম ওয়ালেট সেটেলমেন্ট ও স্কেলযোগ্য ড্র প্রসেসিং রয়েছে।",
    },
    tech: ["Node.js", "SQL", "Cron Jobs", "Socket.io", "Firebase"],
    confidential: true,
    tagline: {
      en: "High-Concurrency • Real-Time • Automated",
      bn: "উচ্চ-কনকারেন্সি • রিয়েল-টাইম • অটোমেটেড",
    },
  },

  {
    title: {
      en: "Employee Portal Backend API",
      bn: "এমপ্লয়ি পোর্টাল ব্যাকএন্ড API",
    },
    desc: {
      en: "RESTful backend system for attendance tracking, leave management and role-based authentication with secure API architecture.",
      bn: "অ্যাটেনডেন্স ট্র্যাকিং, লিভ ম্যানেজমেন্ট ও রোল-বেসড অথেনটিকেশন সহ নিরাপদ RESTful ব্যাকএন্ড সিস্টেম।",
    },
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Masud3332/Employee-Portal",
    confidential: false,
    tagline: {
      en: "RESTful • Secure • Role-Based Access",
      bn: "RESTful • নিরাপদ • রোল-বেসড অ্যাক্সেস",
    },
  },

  {
    title: {
      en: "Voting App Backend API",
      bn: "ভোটিং অ্যাপ ব্যাকএন্ড API",
    },
    desc: {
      en: "Secure voting backend with protected routes, JWT authentication and controlled vote submission workflow.",
      bn: "সুরক্ষিত ভোটিং ব্যাকএন্ড যেখানে প্রোটেক্টেড রুট, JWT অথেনটিকেশন ও নিয়ন্ত্রিত ভোট সাবমিশন সিস্টেম রয়েছে।",
    },
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    github: "https://github.com/Masud3332/votingApp",
    confidential: false,
    tagline: {
      en: "Secure Authentication • Protected Routes • Reliable",
      bn: "নিরাপদ অথেনটিকেশন • প্রোটেক্টেড রুট • নির্ভরযোগ্য",
    },
  },

  {
    title: {
      en: "Authentication & User Profile API",
      bn: "অথেনটিকেশন ও ইউজার প্রোফাইল API",
    },
    desc: {
      en: "Production-ready authentication system with JWT-based login, profile management and secure user session handling.",
      bn: "JWT ভিত্তিক লগইন, প্রোফাইল ম্যানেজমেন্ট ও নিরাপদ ইউজার সেশন হ্যান্ডলিং সহ প্রোডাকশন-রেডি অথেনটিকেশন সিস্টেম।",
    },
    tech: ["Node.js", "Express", "MongoDB", "JWT"],
    github:
      "https://github.com/Masud3332/A-simple-authentication-and-user-profile-system",
    confidential: false,
    tagline: {
      en: "Authentication • JWT Security • Profile Management",
      bn: "অথেনটিকেশন • JWT নিরাপত্তা • প্রোফাইল ম্যানেজমেন্ট",
    },
  },

  {
    title: {
      en: "React Dashboard Frontend",
      bn: "রিয়্যাক্ট ড্যাশবোর্ড ফ্রন্টএন্ড",
    },
    desc: {
      en: "Modern React dashboard interface built with reusable components, responsive layout structure and clean UI architecture.",
      bn: "পুনঃব্যবহারযোগ্য কম্পোনেন্ট, রেসপন্সিভ লেআউট ও পরিষ্কার UI আর্কিটেকচার সহ আধুনিক রিয়্যাক্ট ড্যাশবোর্ড।",
    },
    tech: ["React", "JavaScript"],
    github: "https://github.com/Masud3332/Dashbord",
    confidential: false,
    tagline: {
      en: "Modern UI • Reusable Components • Responsive Design",
      bn: "আধুনিক UI • পুনঃব্যবহারযোগ্য কম্পোনেন্ট • রেসপন্সিভ ডিজাইন",
    },
  },
];
