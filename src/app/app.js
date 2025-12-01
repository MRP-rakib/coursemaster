const express = require('express')
const morgan = require('morgan')
const cors = require('cors')
const { notFoundErrorHandler, errorHandler } = require('../error/errorHandler')
const connectDB = require('../config/db')
const authRouter = require('../routers/authRouter')

 connectDB()

const app = express()
app.use([morgan('dev'), cors(), express.json()])

app.get('/', (_req, res) => {
      res.status(200).json({ message: 'server is running' })
})

app.use('/api/auth/user',authRouter)
app.use('/api/auth/admin',authRouter)
app.use(notFoundErrorHandler)
app.use(errorHandler)
module.exports = app


