const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()


const getAllEnrollments =async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 10
        const skip = (page - 1) * limit

        const [enrollments, total] = await Promise.all([
            prisma.enrollment.findMany({
                where: {isDeleted: false},
                skip,
                take: limit,
                orderBy: {createdAt: 'desc'},
                include: {course: true}
            }),
            prisma.enrollment.count()
        ])


        res.json({
            data: enrollments,
            total,
            page,
            totalPages: Math.ceil(total / limit)
        })
        
    } catch (error) {
        return res.status(500).json({error: error.message})
    }
}


const updateEnrollment = async(req, res) => {
    try{
        const { id } = req.params
        const { status } = req.body

        const enrollment = await prisma.enrollment.update({
            where: {id: Number(id)},
            data: {status},
            include: {course: true}
        })

        res.json(enrollment)

    }catch(err){
        return res.status(500).json({error: err.message})
    }
}


const deleteEnrollment = async(req, res) => {
    try{
        const {id} = req.params

        await prisma.enrollment.update({
            where: {id: Number(id)},
            data: {isDeleted: true}
        })

        res.json({message: 'Заявка удалена'})

    }catch(err){
        return res.status(500).json({error: err.message})
    }
}

module.exports = {getAllEnrollments, updateEnrollment, deleteEnrollment}