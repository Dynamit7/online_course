const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient()


const createCourse = async(req, res) => {
    try{

        const {title, description, level, duration, price, imageUrl, program, schedule, teacherId} = req.body


        if(!title || !description || !price){
            return res.status(400).json({ error: "Title, description and price are required" });
        }

        if(typeof price !== "number" || price < 0){
            return res.status(400).json({ error: "Title, description and price are required" });
        }

        const course = await prisma.course.create({
            data: {
                title,
                description,
                level,
                duration,
                price,
                imageUrl,
                program,
                schedule,
                teacherId: teacherId ? Number(teacherId) : null
            }
        })

        res.status(201).json(course)


    }catch(err){
        res.status(500).json({error: err.message})
    }
}


const updateCourse = async(req, res) => {
    
    const { id } = req.params
    const courseId = Number(id)

    if(isNaN(courseId)){
        return res.status(400).json({error: "Invalid course id"})
    }

    const {title, description, level, duration, price, imageUrl, isActive, program, schedule, teacherId } = req.body;

    const data = {}

    if(title !== undefined) data.title = title
    if (description !== undefined) data.description = description;
    if (level !== undefined) data.level = level;
    if (duration !== undefined) data.duration = duration;

    if (program !== undefined) data.program = program;
    if (schedule !== undefined) data.schedule = schedule;
    if (teacherId !== undefined) data.teacherId = teacherId ? Number(teacherId) : null;


    if(price !== undefined){
        if(typeof price !== 'number' || price < 0){
            return res.status(400).json({error: "Invalid price"})
        }
        data.price = price   
    }

    if (imageUrl !== undefined) data.imageUrl = imageUrl;
    if (isActive !== undefined) data.isActive = isActive;


    if(Object.keys(data).length === 0){
        return res.status(400).json({error: "No valid fields to update"})
    }

    const existing = await prisma.course.findUnique({
        where: { id: courseId }
    })

    if(!existing){
        return res.status(404).json({error: "Course not found"})
    }

    const updateCourse = await prisma.course.update({
        where: { id: courseId},
        data
    })

    res.json(updateCourse)

}


const deleteCourse = async (req, res) => {
    try{

        const { id } = req.params

        await prisma.course.update({
            where: {id: Number(id)},
            data: {isDeleted: true}
        })

        res.json({message: "Course deleted seccessfully "})


    }catch(err){
        res.status(500).json({error: err.message})
    }
}




module.exports = {createCourse, updateCourse, deleteCourse}