export type Project = {
  title: string;
  category: string;
  status: string;
  description: string;
  stack: string[];
  href?: string;
  cta?: string;
  repo?: string;
};

export const featuredProject: Project = {
  title: "Production GRC Application",
  category: "Complyr",
  status: "Professional Experience",
  description:
    "Production application work with React, TypeScript, Node.js, PostgreSQL, and AWS, contributing to interfaces, authentication, workflows, and cloud integrations.",
  stack: ["React", "TypeScript", "JavaScript", "Node.js", "PostgreSQL", "AWS"],
  href: "#experience",
  cta: "View experience",
};

export const personalProjects: Project[] = [
  {
    title: "ThinkBoard",
    category: "Full-stack MERN notes app",
    status: "Personal Project",
    description:
      "A full-stack note-taking application with CRUD REST APIs, MongoDB Atlas persistence, Upstash Redis sliding-window rate limiting, and a responsive React and Tailwind UI.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "Upstash Redis"],
    href: "https://thinkboard-yc9g.onrender.com/",
    cta: "Live demo",
    repo: "https://github.com/AmanKrishnaThakur/thinkboard",
  },
  {
    title: "Movie Discovery & Search",
    category: "API-powered movie browser",
    status: "Personal Project",
    description:
      "A movie browser that fetches popular titles and search results from TMDB, then builds poster and title cards in the page.",
    stack: ["HTML", "CSS", "JavaScript", "Fetch API", "DOM"],
    href: "https://amankrishnathakur.github.io/MovieDiscovery/",
    cta: "Live demo",
    repo: "https://github.com/AmanKrishnaThakur/MovieDiscovery",
  },
  {
    title: "Weather App",
    category: "API-powered interface",
    status: "Personal Project",
    description:
      "Search a city to see current conditions. Uses asynchronous requests to display weather results or an error state.",
    stack: ["JavaScript", "HTML", "CSS", "Fetch API", "Async/Await"],
    href: "https://amankrishnathakur.github.io/WeatherApp/",
    cta: "Live demo",
    repo: "https://github.com/AmanKrishnaThakur/WeatherApp",
  },
  {
    title: "Dragon Repeller RPG",
    category: "Interactive game",
    status: "In Progress",
    description:
      "A browser RPG with location changes, inventory, combat, and upgrades managed through JavaScript state.",
    stack: ["JavaScript", "HTML", "CSS", "State Management"],
  },
];

export const moreProjects: Project[] = [
  {
    title: "Rock Paper Scissors",
    category: "Browser game",
    status: "Personal Project",
    description: "Randomized computer choices, round evaluation, and player and computer scores updated through DOM events.",
    stack: ["JavaScript", "HTML", "CSS", "DOM", "Events"],
  },
  {
    title: "Stopwatch",
    category: "Timing interface",
    status: "Fundamentals",
    description: "Start, stop, and reset controls built with JavaScript timers and elapsed-time state.",
    stack: ["JavaScript", "DOM"],
  },
  {
    title: "Digital Clock",
    category: "Live display",
    status: "Fundamentals",
    description: "A 12-hour clock updated every second with the Date API and DOM updates.",
    stack: ["JavaScript", "Date API"],
  },
  {
    title: "Temperature Converter",
    category: "Input utility",
    status: "Fundamentals",
    description: "Converts a typed temperature between Celsius and Fahrenheit using radio controls.",
    stack: ["JavaScript", "Forms"],
  },
  {
    title: "Simple Counter",
    category: "DOM exercise",
    status: "Fundamentals",
    description: "Increment, decrement, and reset controls for a counter displayed on the page.",
    stack: ["JavaScript", "DOM"],
  },
];
