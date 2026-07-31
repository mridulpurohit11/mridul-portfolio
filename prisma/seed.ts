import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.project.createMany({
    data: [
      {
        title: "Project LOOP",
        description:
          "A SaaS feedback intelligence platform with AI-powered classification, RBAC, and analytics dashboards.",
        techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Claude API"],
        status: "in_progress",
        order: 1,
      },
      {
        title: "Dijkstra Pathfinding Visualizer",
        description:
          "A full-stack visualizer for Dijkstra's shortest path algorithm, built with a team of four students.",
        techStack: ["HTML", "Node.js", "Express"],
        status: "live",
        order: 2,
      },
    ],
  });

  console.log("Seed data inserted successfully.");
}

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });