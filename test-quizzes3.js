const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();
prisma.kuis.findMany({
  include: {
    questions: {
      select: { id: true }
    }
  }
}).then(res => console.log(JSON.stringify(res))).catch(console.error).finally(() => prisma.$disconnect());
