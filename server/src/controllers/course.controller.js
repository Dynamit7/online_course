const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()


const getAllCourses = async (req, res) => {
    try {
        const page = parseInt(req.query.page) || 1
        const limit = parseInt(req.query.limit) || 10
        const skip = (page - 1) * limit

        const {search, level, minPrice, maxPrice} = req.query

        const where = {
            isActive: true,
            isDeleted: false
        }

        if(search) {
            where.OR = [
                {title: {contains: search, mode: 'insensitive'}},
                {description: {contains: search, mode: 'insensitive'}},
            ]
        }

        if(level) {
            where.level = level
        }

        if(minPrice || maxPrice){
            where.price = {}
            if(minPrice) where.price.gte = Number(minPrice)
            if(maxPrice) where.price.lte = Number(maxPrice)
        }

        const [courses, total] = await Promise.all([
            prisma.course.findMany({
                where,
                skip,
                take: limit,
                orderBy: {createdAt: 'desc'}
            }),
            prisma.course.count({
                where
            })
        ])

        res.json({
            data: courses,
            total,
            page,
            totalPages: Math.ceil(total / limit)
        })

///
        // const courses = await prisma.course.findMany({
        //     where: {isActive: true}
        // })
        // res.json(courses)
///

    }catch(err){
        res.status(500).json({error: err.message})
    }
}


const getCourseById = async(req, res) => {
    try{
        const {id} = req.params
        const course = await prisma.course.findUnique({
            where: { id: Number(id) },
            include: {teacher: true}
        })

        if(!course || course.isDeleted){
               return res.status(404).json({ error: "Course not found" })
        }

        res.json(course)

    }catch(err){
        res.status(500).json({error: err.message})
    }
}


module.exports = {getAllCourses, getCourseById}