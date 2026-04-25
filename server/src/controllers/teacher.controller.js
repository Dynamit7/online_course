const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient();


const getAllTeachers = async(req, res) =>{
    try{
        const teachers = await prisma.teacher.findMany({
            where: {isDeleted: false}
        })

        res.json({data: teachers})

    }catch(err){
        res.status(500).json({error: err.message})
    }
}


module.exports = {getAllTeachers}