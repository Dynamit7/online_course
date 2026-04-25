const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient()

const getContacts = async (req, res) => {
    
    try{
        
        const contact = await prisma.contact.findFirst()
        res.json(contact)

    }catch(err){
        res.status(500).json({error: err.message})
    }

}

module.exports = {getContacts}