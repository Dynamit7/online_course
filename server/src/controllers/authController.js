  const bcrypt = require('bcrypt')
  const { PrismaClient } = require('@prisma/client')
  const jwt = require("jsonwebtoken")

  const prisma = new PrismaClient()

  const register = async (req, res) => {
    try{

      const {username, email, password} = req.body

      if(!username || !password || !email){
        return res.status(400).json({error: "Please provide username and password "})
      }

      const existingUser = await prisma.user.findUnique({
        where: {email}
      })

      if(existingUser){
        return res.json({message: "User with this email already exists"})
      }

      const hashPassword = await bcrypt.hash(password, 10)

      const user = await prisma.user.create({
        data: {name: username, email, password: hashPassword}
      })


      res.json(user)


    }catch(err){
      res.status(500).json({error: err.message})
    }
  };

  const login = async(req, res) => {
    try{
      const {email, password} = req.body

      if(!email || !password) {
        return res.status(400).json({error: "Please provide email and password"})
      }

      const user = await prisma.user.findUnique({
        where: {email}
      })

      if(!user){
        return res.status(400).json({error: "User not found"})
      }

      const valid = await bcrypt.compare(password, user.password)
      if(!valid){
        return res.status(400).json({error: "Username or Password WRONG"})
      }

      const payload = { id: user.id, role: user.role }

      const accessToken = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: '15m'})
      const refreshToken = jwt.sign(payload, process.env.JWT_SECRET, {expiresIn: "7d"})

      await prisma.refreshToken.deleteMany({ where: { userId: user.id } });
      
      await prisma.refreshToken.create({
        data: {token: refreshToken, userId: user.id}
      })

      res.json({accessToken, refreshToken, user_id: user.id})
      


    }catch(err){
      res.status(500).json({ error: err.message })
    }
  }


  const refreshToken = async (req, res) => {
    try{

      const {refreshToken} = req.body

      if(!refreshToken){
        return res.status(400).json({error: "Refresh token is required"})
      }

      const stored = await prisma.refreshToken.findUnique({
        where: {token: refreshToken}
      })

      if(!stored){
        return res.status(400).json({error: "Invalid refresh token"})
      }

      let decoded
      try{
        decoded = jwt.verify(refreshToken, process.env.JWT_SECRET)

      }catch(err){
        return res.status(400).json({error: "Invalid refresh token"})
      }

      await prisma.refreshToken.delete({
        where: {token: refreshToken}
      })

      const newAccessToken = jwt.sign({id: decoded.id, role: decoded.role}, process.env.JWT_SECRET, {expiresIn: "15m"})
      const newRefreshToken = jwt.sign({id: decoded.id, role: decoded.role}, process.env.JWT_SECRET, {expiresIn: "7d"})


      await prisma.refreshToken.create({
        data: {token: newRefreshToken, userId: decoded.id}
      })

      res.json({accessToken: newAccessToken, refreshToken: newRefreshToken})



    }catch(err){
      res.status(500).json({error: err.message})
    }


  }

  module.exports = { register, login, refreshToken};