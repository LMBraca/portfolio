export interface SkillCategory {
  name: { en: string; es: string };
  skills: string[];
}

export const skillCategories: SkillCategory[] = [
  {
    name: { en: "Languages", es: "Lenguajes" },
    skills: ["Python", "JavaScript", "TypeScript", "C#", "Java", "C++", "Go", "Swift"],
  },
  {
    name: { en: "Frontend", es: "Frontend" },
    skills: ["React", "Next.js", "Angular", "React Native (Expo)", "SwiftUI", "HTML/CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    name: { en: "Backend", es: "Backend" },
    skills: ["ASP.NET", ".NET / WPF", "Node.js", "FastAPI", "Flask", "REST APIs", "OAuth2/JWT"],
  },
  {
    name: { en: "Databases", es: "Bases de Datos" },
    skills: ["PostgreSQL", "TimescaleDB", "SQL Server", "MongoDB", "SQLite", "Redis", "Supabase", "Drizzle ORM", "Prisma"],
  },
  {
    name: { en: "Cloud & DevOps", es: "Nube y DevOps" },
    skills: ["Azure", "AWS", "Vercel", "Docker", "CI/CD", "Tailscale", "Caddy", "systemd"],
  },
  {
    name: { en: "Tools & Platforms", es: "Herramientas y Plataformas" },
    skills: ["Git", "Revit API", "Autodesk Construction Cloud", "Stripe", "Firebase", "Mapbox", "Leaflet", "Three.js", "Home Assistant", "Sentry"],
  },
];
