import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function main() {
  console.log('Database is ready for contact messages.')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await db.$disconnect()
  })
