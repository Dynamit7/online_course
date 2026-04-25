const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()


const createHero = async(req, res) => {
    try{  
        const {title, subtitle, imageUrl} = req.body

        if(!title || !subtitle) {
           return res.status(400).json({ error: "Title, subtitle are required" }); 
        }

          await prisma.hero.deleteMany()

        // создаём одну новую
        const hero = await prisma.hero.create({
            data: { title, subtitle, imageUrl }
        })
      

        res.json(hero)


    }catch(err){
        res.status(500).json({error: err.message})
    }
}

module.exports = {createHero}