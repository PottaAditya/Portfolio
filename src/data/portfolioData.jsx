import React from "react";
import { SiLaravel, SiPhp, SiMysql, SiNodedotjs, SiGithub, SiPostman } from "react-icons/si";
import { FaServer, FaShieldAlt, FaGitAlt } from "react-icons/fa";

export const greetings = ["欢迎", "おはよう", "HELLO", "SALAM", "BONJOUR", "안녕하세요"];

export const languages = ["EN", "ID", "JPN", "SG", "CH"];

export const aboutDictionary = {
  EN: {
    aboutP1: "I am an aspiring back-end developer from Indonesia heavily focused on ensuring user logic runs smoothly, while prioritizing how users feel safe and secure when interacting with the system.",
    aboutP2: "My development workflow thoroughly revolves around standard MVC architecture, clean practices, and strict web security parameters to guarantee high-performance server logic.",
  },
  ID: {
    aboutP1: "Saya adalah seorang aspiring back-end developer asal Indonesia yang berfokus penuh memastikan logika pengguna berjalan lancar, sekaligus memprioritaskan bagaimana pengguna merasa aman saat menggunakan situs web kami.",
    aboutP2: "Alur kerja pengembangan saya sangat bergantung pada arsitektur MVC, praktik penulisan kode yang bersih, serta standar keamanan yang ketat untuk menjamin performa logika server.",
  },
  JPN: {
    aboutP1: "私はインドネシアを拠点にするバックエンド開発者志望で、ユーザーロジックがスムーズに動作することに重点を置き、Webサイトを安全に利用できる環境づくりに注力しています。",
    aboutP2: "開発のワークフローは、全般的にMVCアーキテクチャ、クリーンコードの実践、および厳格なセキュリティ基準を轴に、高性能なサーバーロジックを保証します。",
  },
  SG: {
    aboutP1: "I am an aspiring back-dev from Indonesia, heavily focused on making sure user logic runs smoothly, and making sure users feel damn safe when using the website.",
    aboutP2: "My development workflow standard one, always revolving around structured MVC architecture and super strict security standards to secure the server logic.",
  },
  CH: {
    aboutP1: "我是一名来自印度尼西亚的后端开发工程师，专注于确保用户逻辑顺畅运行，并高度重视用户在访问我们网站时的安全感与真实信任度。",
    aboutP2: "我的核心开发流程完全围绕标准的 MVC 架构体系展开，并遵循严苛的安全机制 Navy 标准，以打造高性能的后端逻辑。",
  },
};

export const skillTree = [
  {
    category: "BACKEND FRAMEWORK AND LANGUAGE",
    icon: <FaServer />,
    skills: [
      { name: "Laravel", level: "Advanced", icon: <SiLaravel />, desc: "MVC Architecture & Blade Systems" },
      { name: "PHP Native", level: "Advanced", icon: <SiPhp />, desc: "Vanilla Logic & OOP Foundations" },
      { name: "Node.js", level: "Learning", icon: <SiNodedotjs />, desc: "Asynchronous Server Runtimes" },
    ],
  },
  {
    category: "DB AND SECURITY",
    icon: <FaShieldAlt />,
    skills: [
      { name: "MySQL / SQL", level: "Intermediate", icon: <SiMysql />, desc: "Relational DB & Optimization" },
      { name: "Web Security", level: "Intermediate", icon: <FaShieldAlt />, desc: "SQLi Injection Prevention & Hashing" },
    ],
  },
  {
    category: "TOOLS",
    icon: <FaGitAlt />,
    skills: [
      { name: "GitHub", level: "Learning", icon: <SiGithub />, desc: "Version Control & Team Workflow" },
      { name: "Postman", level: "Intermediate", icon: <SiPostman />, desc: "API Endpoint Testing & Docs" },
    ],
  },
];

export const projectsData = [
  {
    title: "Weather Wise Website ( Back End )",
    subtitle: "A Weather Website",
    role: "Back End DEVELOPER",
    date: "Mei 2026",
    desc: "A Test Website To Learn How To Consume A API.",
    tags: ["React", "Laravel", "Tailwind CSS"],
    imageHolder: "/images/Weather.jpeg",
    codeUrl: "https://github.com/PottaAditya/WeatherWiseBack-end",
  },
  {
    title: "Perpustakaan Php Native",
    subtitle: "A Library Using A Php native",
    role: "FULL STACK",
    date: "Desember 2025",
    desc: "A First My Real Back-end Project",
    tags: ["Php Native", "Css", "HTML"],
    imageHolder: "/images/book.jpeg",
    codeUrl: "https://github.com/PottaAditya/LandingPage",
  },
    {
    title: "Weather Wise Website ( Front End )",
    subtitle: "A Weather Website",
    role: "Front End DEVELOPER",
    date: "Mei 2026",
    desc: "A Test Website To Learn How A Front end receive data from back end",
    tags: ["React", "Laravel", "Tailwind CSS"],
    imageHolder: "/images/Weather.jpeg",
    codeUrl: "https://github.com/PottaAditya/WeatherWiseFront-End",
  },
];  