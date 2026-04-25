const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient()


const getAllReviews = async (req, res) => {

    try{    
        
        const reviews = await prisma.review.findMany({
            where: {isActive: true, isDeleted: false},
            orderBy: {createdAt: 'desc'}
        })

        res.json({data: reviews})

    }catch(err){
        res.status(500).json({error: err.message})
    }

}


module.exports = {getAllReviews}