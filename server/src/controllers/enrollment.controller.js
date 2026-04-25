const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()


const createEnrollment = async (req, res) => {

    try{    
        const {name, phone, courseId} = req.body

        if(!name || !phone || !courseId){
            return res.status(400).json({error: 'Имя, телефон и курс обязательны'})
        }

        const course = await prisma.course.findUnique({
            where: {id: Number(courseId)}
        })

        if(!course){
            return res.status(400).json({error: "Курс не найден"})
        }

        const enrollment = await prisma.enrollment.create({
            data: {
                name,
                phone,
                courseId: Number(courseId)
            }
        })

        res.status(201).json(enrollment)

    }catch(err){
        res.status(500).json({error: err.message})

    }
}

module.exports = {createEnrollment}