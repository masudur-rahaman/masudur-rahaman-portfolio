import { IconType } from "react-icons";

import {
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiNextdotjs,
  SiSocketdotio,
  SiMysql,
  SiJavascript,
  SiRedis,
  SiFirebase,
  SiStripe,
  SiRazorpay,
  SiReact,
  SiFlutter,
  SiPostgresql,
} from "react-icons/si";

export interface Skill {
  name: {
    en: string;
    bn: string;
  };
  level: number;
  icon: IconType;
}

export interface SkillCategory {
  title: {
    en: string;
    bn: string;
  };
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    title: {
      en: "Backend Engineering",
      bn: "ব্যাকএন্ড ইঞ্জিনিয়ারিং",
    },
    skills: [
      {
        name: { en: "Node.js", bn: "Node.js" },
        level: 90,
        icon: SiNodedotjs,
      },
      {
        name: { en: "Express.js", bn: "Express.js" },
        level: 85,
        icon: SiExpress,
      },
      {
        name: { en: "Socket.io", bn: "Socket.io" },
        level: 85,
        icon: SiSocketdotio,
      },
      {
        name: { en: "Redis", bn: "Redis" },
        level: 75,
        icon: SiRedis,
      },
    ],
  },
  {
    title: {
      en: "Frontend Engineering",
      bn: "ফ্রন্টএন্ড ইঞ্জিনিয়ারিং",
    },
    skills: [
      {
        name: { en: "JavaScript", bn: "JavaScript" },
        level: 90,
        icon: SiJavascript,
      },
      {
        name: { en: "React.js", bn: "React.js" },
        level: 85,
        icon: SiReact,
      },
      {
        name: { en: "Next.js", bn: "Next.js" },
        level: 85,
        icon: SiNextdotjs,
      },
    ],
  },
  {
    title: {
      en: "Mobile Development",
      bn: "মোবাইল ডেভেলপমেন্ট",
    },
    skills: [
      {
        name: { en: "Flutter", bn: "Flutter" },
        level: 70,
        icon: SiFlutter,
      },
    ],
  },
  {
    title: {
      en: "Databases",
      bn: "ডাটাবেস",
    },
    skills: [
      {
        name: { en: "MongoDB", bn: "MongoDB" },
        level: 80,
        icon: SiMongodb,
      },
      {
        name: { en: "PostgreSQL", bn: "PostgreSQL" },
        level: 75,
        icon: SiPostgresql,
      },
      {
        name: { en: "SQL / Sequelize", bn: "SQL / Sequelize" },
        level: 80,
        icon: SiMysql,
      },
    ],
  },
  {
    title: {
      en: "Cloud & Integrations",
      bn: "ক্লাউড ও ইন্টিগ্রেশন",
    },
    skills: [
      {
        name: { en: "Firebase", bn: "Firebase" },
        level: 75,
        icon: SiFirebase,
      },
      {
        name: { en: "Payment Gateway (Stripe)", bn: "পেমেন্ট গেটওয়ে (Stripe)" },
        level: 75,
        icon: SiStripe,
      },
      {
        name: { en: "Razorpay", bn: "Razorpay" },
        level: 80,
        icon: SiRazorpay,
      },
    ],
  },
];
