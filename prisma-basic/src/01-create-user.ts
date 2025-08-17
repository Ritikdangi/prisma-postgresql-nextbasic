
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
// if u want to see behind sql queries in terminal .. add argument  const prisma = new PrismaClient({log: ['info', 'query'],}) above 
async function main() {
    // write all your prisma queries  here ...
    // step - now run tsc -b command // then node dist/ create-user.js so it will run this query and db will update entry 
  await prisma.user.create({
    data: {
     email: "harkirat1@gmail.com",
     name: "harkriat"
    }
  })
}

main()
  .then(async () => {
    console.log("done");
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })