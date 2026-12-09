
import { EventStatus } from "@prisma/client";

const seedNow = new Date();

const addDays = (date: Date, days: number) =>
  new Date(date.getTime() + days * 24 * 60 * 60 * 1000);

const hackSprintStartAt = addDays(seedNow, 14);
const hackSprintEndAt = addDays(hackSprintStartAt, 1);

const hackSprintOpeningEnd = new Date(
  hackSprintStartAt.getTime() + 30 * 60 * 1000,
);
const hackSprintDevelopmentEnd = new Date(
  hackSprintEndAt.getTime() - 2 * 60 * 60 * 1000,
);

const systemsSessionStartAt = addDays(seedNow, 21);
const systemsSessionEndAt = new Date(
  systemsSessionStartAt.getTime() + 2.5 * 60 * 60 * 1000,
);

const showcaseStartAt = addDays(seedNow, 45);
const showcaseEndAt = new Date(
  showcaseStartAt.getTime() + 4 * 60 * 60 * 1000,
);

export const eventSeriesSeeds = [
  {
    name: "Flagship Events",
    slug: "flagship",
    description: "Major flagship events organized by CoRE VCET.",
  },
  {
    name: "Technical Sessions",
    slug: "technical-sessions",
    description:
      "Technical talks, peer-learning sessions, and engineering discussions.",
  },
  {
    name: "Workshops",
    slug: "workshops",
    description: "Hands-on workshops for developing technical skills.",
  },
  {
    name: "Innovation Showcases",
    slug: "innovation-showcases",
    description:
      "Events showcasing student ideas, projects, and innovations.",
  },
];

export const eventSeeds = [
  {
    title: "CoRE HackSprint 2026",
    slug: "core-hacksprint-2026",
    seriesSlug: "flagship",
    tagLine: "Build innovative solutions through teamwork.",
    description:
      "CoRE VCET's flagship 24-hour engineering buildathon for students to develop practical software and hardware solutions.",
    location: "VCET Main Auditorium and CoRE Innovation Lab",
    isOnline: false,
    startAt: hackSprintStartAt,
    endAt: hackSprintEndAt,
    registrationDeadline: addDays(hackSprintStartAt, -2),
    capacity: 70,
    status: EventStatus.REGISTRATION_OPEN,
    eligibility: "Open to VCET students",
    schedule: [
      {
        title: "Opening Ceremony",
        description: "Welcome and event introduction",
        startTime: hackSprintStartAt,
        endTime: hackSprintOpeningEnd,
      },
      {
        title: "Project Development",
        description: "Teams work on their solutions",
        startTime: hackSprintOpeningEnd,
        endTime: hackSprintDevelopmentEnd,
      },
      {
        title: "Final Presentations",
        description: "Teams demonstrate their projects",
        startTime: hackSprintDevelopmentEnd,
        endTime: hackSprintEndAt,
      },
    ],
    rules: [
      "All participants must follow the event schedule.",
      "Teams must submit their projects before the final deadline.",
    ],
  },
  {
    title: "CoRExchange: Distributed Systems and Prisma Architecture",
    slug: "corexchange-systems-session",
    seriesSlug: "technical-sessions",
    tagLine:
      "Peer-led engineering deep dive into production backend design.",
    description:
      "A technical session covering PostgreSQL transaction safety, role-based access control, and backend application architecture.",
    location: "CSE Seminar Hall, VCET Puttur",
    isOnline: false,
    startAt: systemsSessionStartAt,
    endAt: systemsSessionEndAt,
    capacity: 50,
    status: EventStatus.UPCOMING,
    eligibility: "Open to all VCET students",
    schedule: [],
    rules: [],
  },
  {
    title: "Introduction to Open Source",
    slug: "introduction-to-open-source",
    seriesSlug: "workshops",
    tagLine: "Explore collaborative software development.",
    description:
      "An introductory workshop covering Git, GitHub, collaboration, and contributing to open-source projects.",
    location: "Computer Lab, VCET Puttur",
    isOnline: false,
    startAt: new Date("2025-09-10T04:00:00.000Z"),
    endAt: new Date("2025-09-10T07:00:00.000Z"),
    capacity: 45,
    status: EventStatus.COMPLETED,
    eligibility: "Open to VCET students",
    schedule: [],
    rules: [],
  },
  {
    title: "AI and Machine Learning Workshop",
    slug: "ai-machine-learning-workshop",
    seriesSlug: "workshops",
    tagLine: "Discover practical applications of AI.",
    description:
      "A student workshop introducing artificial intelligence and machine learning concepts through practical demonstrations.",
    location: "CSE Seminar Hall, VCET Puttur",
    isOnline: false,
    startAt: new Date("2025-10-15T04:00:00.000Z"),
    endAt: new Date("2025-10-15T08:00:00.000Z"),
    capacity: 60,
    status: EventStatus.COMPLETED,
    eligibility: "Open to VCET students",
    schedule: [],
    rules: [],
  },
  {
    title: "Student Innovation Showcase",
    slug: "student-innovation-showcase",
    seriesSlug: "innovation-showcases",
    tagLine: "A platform for student ideas.",
    description:
      "A planned showcase for students to present innovative project ideas and prototypes.",
    location: "VCET Innovation Lab, Puttur",
    isOnline: false,
    startAt: showcaseStartAt,
    endAt: showcaseEndAt,
    capacity: 40,
    status: EventStatus.DRAFT,
    eligibility: "Open to VCET students",
    schedule: [],
    rules: [],
  },
];
