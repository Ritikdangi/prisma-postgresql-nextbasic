
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient({
    log: ['info', 'query']
})

  // SELECT * FROM question OFFSET 0 LIMIT 10  ( 10 question from first page i means 10 starting problem)
 // SELECT * FROM question offset 10 limit 10 ( from next 10 question , show limt = 10 next problems ....)
  // its similar  , can use for pagination    take = limit  ,skip = offset
async function main() {
  let res = await prisma.post.findMany({
    take: 2, // how many take at time 
    skip : 2// then how many u will skip 
  })
    console.log(res);
    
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