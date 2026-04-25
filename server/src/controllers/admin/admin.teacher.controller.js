const { PrismaClient } = require('@prisma/client')

const prisma  = new PrismaClient()


const createTeacher = async(req, res) => {

    try{
        const { name, subject, experience, description, imageUrl } = req.body

        if(!name || !subject || !experience || !description){
            return res.status(400).json({error: "Required (name subject experience description"})

        }

        const teacher = await prisma.teacher.create({
            data: {name, subject, experience, description, imageUrl}
        })

        res.status(201).json(teacher)


    }catch(err){
        res.status(500).json({error: err.message})
    }

    

}


const updateTeacher = async(req, res) => {
    try{

        const { id } = req.params

        const { name, subject, experience, description, imageUrl } = req.body

        const data = {}

        if(name !== undefined) data.name = name
        if(subject !== undefined) data.subject = subject
        if(experience !== undefined) data.experience = experience
        if(description !== undefined) data.description = description
        if(imageUrl !== undefined) data.imageUrl = imageUrl
        

        if(Object.keys(data).length === 0){
            return res.status(400).json({error: "No valid fields to update"})
        }

        const existing = await prisma.teacher.findUnique({
            where: {id: Number(id)}
        })

        if(!existing) {
            return res.status(404).json({error: "Not found"})
        }

        const updateTeacher = await prisma.teacher.update({
            where: {id: Number(id)},
            data
        })

        res.json(updateTeacher)





    }catch(err){
        res.status(500).json({error: err.message})
    }
}



const deleteTeacher = async(req, res) => {
    try{
        const {id} = req.params

        await prisma.teacher.update({
            where: {id: Number(id)},
            data: {isDeleted: true}
        })

        res.json({message: "Teacher deleted"})
        
    }catch(err){
        res.status(500).json({error: err.message})
    }
}


module.exports = {createTeacher, updateTeacher, deleteTeacher}