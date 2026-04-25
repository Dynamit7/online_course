const {PrismaClient} = require('@prisma/client')

const prisma = new PrismaClient()

const createReview = async (req, res) => {
  try {
    const { author, text, rating } = req.body
    const review = await prisma.review.create({
      data: { author, text, rating }
    })
    res.status(201).json(review)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const updateReview = async (req, res) => {
  try {
    const { id } = req.params
    const review = await prisma.review.update({
      where: { id: Number(id) },
      data: req.body
    })
    res.json(review)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

const deleteReview = async (req, res) => {
  try {
    const { id } = req.params
    await prisma.review.update({ 
      where: { id: Number(id) },
      data: {isDeleted: true} 
    })
    res.json({ message: "Review deleted" })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
}

module.exports = { createReview, updateReview, deleteReview }