const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient()

const getHero = async(req, res) => {
    try{
        const hero = await prisma.hero.findFirst()
        res.json(hero)

    }catch(err){
        res.status(500).json({error: err.message})
    }
}


module.exports = {getHero}