
import f1 from "../assets/football-1.jpg";
import f2 from "../assets/football-2.jpg";

import c1 from "../assets/companyhub-1.jpg";
import c2 from "../assets/companyhub-2.jpg";
import c3 from "../assets/companyhub-3.jpg";
import c4 from "../assets/companyhub-4.jpg";
import c5 from "../assets/companyhub-5.jpg";

import g1 from "../assets/games-1.jpg";
import g2 from "../assets/games-2.jpg";
import g3 from "../assets/games-3.jpg";

import s1 from "../assets/sql-1.jpg";

import freecodecamp from "../assets/freecodecamp.png";
import mysql from "../assets/mysql.jpeg";
import claudecode from "../assets/claude.jpeg";
import RestApi from "../assets/RestApi.png"
export const contact = {
  email: "yassinnasrallah427@gmail.com",
  github: "https://github.com/YassinNasrallah",
 linkedin: "https://www.linkedin.com/in/yassin-nasrallah-67163839a/"
};

const gh = (repo) => `${contact.github}/${repo}`;

export const categories = [
  {
    id: "react",
    title: "Front-End Projects",
    note: "Component architecture, reusable UI and REST API integration.",
    projects: [
      {
        name: "Game Discovery",
        repo: gh("game-discovery"),
        demo: "https://yassinnasrallah.github.io/game-discovery",
        images: [g1, g2, g3],
        text: "Responsive game browsing app built on the RAWG API, with live search suggestions, Swiper sliders for top-rated, upcoming and PlayStation games, and a details page with screenshots and platforms.",
        tech: ["React", "JavaScript", "React Router", "Context API", "Swiper", "CSS"]
      },
      {
        name: "CompanyHub",
        repo: gh("CompanyHub-typescript"),
        images: [c1, c2, c3, c4, c5],
        text: "Responsive company admin dashboard with overview, profile, users and settings screens. Includes debounced search and a paginated users table from DummyJSON, with sample company data. The add-user and settings forms are interface only.",
        tech: ["React", "TypeScript", "React Router", "Tailwind CSS", "Lucide"]
      },
            {
        name: "Football Analyst",
        repo: gh("FootballAnalyst-typeScript"),
        images: [f1, f2],
        text: "Football data app built on API-Football. Shows Champions League match results and a debounced team search, using reusable components and custom hooks. The Players page is still in development.",
        tech: ["React", "TypeScript", "Vite", "React Router", "Swiper", "CSS"]
      }
    ]
  },

  {
    id: "backend",
    title: "Backend Projects",
    note: "REST APIs, security and testing with Java.",
    projects: [
      {
        name: "Bookstore REST API",
        repo: gh("bookstore-rest-api"),
        images: [RestApi],
        text: "REST API to get, list, create and update books, with pagination and sorting. HTTP Basic authentication, BCrypt-encoded in-memory users, ADMIN and USER roles, and integration tests.",
        tech: ["Java", "Spring Boot", "Spring Security", "Spring Data JDBC", "H2", "JUnit 5", "Maven"]
      }
    ]
  },

  {
    id: "sql",
    title: "SQL & Database Projects",
    note: "Querying and analysing data in MySQL.",
    projects: [
      {
        name: "Orders Management System",
        repo: gh("Ordersmanagemnt"),
        images: [s1],
        text: "MySQL query exercises on a single imported Superstore table (no table relationships): filtering, sorting, pagination, grouping, and sales and profit totals.",
        tech: ["MySQL", "SQL"]
      }
    ]
  }
];

export const skills = {
  "Programming Languages": ["JavaScript", "TypeScript", "Java", "SQL"],
  "Frontend Development": ["React", "HTML", "CSS"],
  "Backend Development": ["Spring Boot", "REST APIs", "Spring Security"],
  "Databases": ["MySQL"]
};

export const certificates = [
  {
    title: "Front End Development Libraries",
    issuer: "freeCodeCamp",
    image: freecodecamp,
    text: "Frontend development and libraries.",
    link: ""
  },
  {
    title: "Claude Code",
    issuer: "",
    image: claudecode,
    text: "Certificate in Claude Code.",
    link: ""
  },
  {
    title: "MySQL – Basic",
    issuer: "",
    image: mysql,
    text: "SQL fundamentals and database querying.",
    link: ""
  }
];
