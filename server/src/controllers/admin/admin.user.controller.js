const { PrismaClient } = require('@prisma/client')
const bcrypt = require('bcrypt')

const prisma = new PrismaClient()

const getUsers = async(req, res) => {
    try{
        const users = await prisma.user.findMany({
            where: {isDeleted: false},
            select: {id: true, name: true, email: true, role: true, createdAt: true},
            orderBy: {createdAt: 'desc'}
        })

        res.json({data: users})

    }catch(err){
        res.status(500).json({error: err.message})
    }
}



const createUser = async (req, res) => {
    try{

        const {name, email, password, role} = req.body

        if(!name || !email || !password) {
            return res.status(400).json({error: "name, email, password are required"})
        }

        const existing = await prisma.user.findUnique({
            where: {email}
        })

        if(existing){
            return res.status(400).json({error: "User with this email already exists"})
        }

        const hashPassword = await bcrypt.hash(password, 10)

        const user = await prisma.user.create({
            data: {
                name, 
                email,
                password: hashPassword,
                role: role === 'ADMIN' ? 'ADMIN' : 'USER'
            },
            select: {id: true, name: true, email: true, role: true, createdAt: true}
        })

        res.status(201).json(user)

    }catch(err){
        res.status(500).json({error: err.message})
    }
}


const updateUser = async(req, res) => {
    try{

        const { id } = req.params
        const {name, email, password, role} = req.body

        const data = {}

        if(name !== undefined) data.name = name
        if(email !== undefined) data.email = email
        if(role !== undefined) data.role = role
        if(password){
            data.password = await bcrypt.hash(password, 10)
        }

        if (Object.keys(data).length === 0){
            return res.status(400).json({error: "No fields to update"})
        }

        const existing = await prisma.user.findUnique({
            where: {id: Number(id)}
        })

        if(!existing){
            return res.status(404).json({error: "Not Found"})
        }

        const update = await prisma.user.update({
            where: {id: Number(id)},
            data,
            select: { id: true, name: true, email: true, role: true, createdAt: true }
        })

        res.json(update)

    }catch(error) {
        res.select(500).json({error: err.message})
    }
}

const deleteUser = async (req, res) => {
    try{

        const {id} = req.params

        if(Number(id) === req.user.id){
            return res.status(400).json({error: "You cannot delete yourself"})
        }

        await prisma.user.update({
            where: {id: Number(id)},
            data: {isDeleted: true}
        })

        res.json({message: "User deleted"})

    }catch(err){
        res.status(500).json({error: err.message})
    }
}


module.exports = {getUsers, createUser, updateUser, deleteUser}