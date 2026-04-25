const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient()

const upsertContact = async (req, res) => {
  try {
    const { address, phone, email, telegram, instagram, workHours } = req.body

    const existing = await prisma.contact.findFirst()

    let contact
    if (existing) {
      contact = await prisma.contact.update({
        where: { id: existing.id },
        data: { address, phone, email, telegram, instagram, workHours }
      })
    } else {
      contact = await prisma.contact.create({
        data: { address, phone, email, telegram, instagram, workHours }
      })
    }

    res.json(contact)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { upsertContact }