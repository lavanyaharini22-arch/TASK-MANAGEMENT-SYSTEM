const path = require('path')
const express = require('express')
const cors = require('cors')
const helmet = require('helmet')
const morgan = require('morgan')
const rateLimit = require('express-rate-limit')
const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./docs/swagger')
const authRoutes = require('./routes/authRoutes')
const taskRoutes = require('./routes/taskRoutes')
const { notFound, errorHandler } = require('./middleware/errorMiddleware')

const app = express()
app.set('trust proxy', 1)
app.use(helmet({ contentSecurityPolicy: false }))
app.use(cors())
app.use(express.json({ limit: '10kb' }))
if (process.env.NODE_ENV !== 'production') app.use(morgan('dev'))

const limiter = (max) => rateLimit({ windowMs: 15 * 60 * 1000, max, standardHeaders: true, legacyHeaders: false,
  message: { success: false, message: 'Too many requests, please try again later.' } })
app.use('/api', limiter(500))
app.use('/api/auth', limiter(30))

// Server status
app.get('/', (req, res) =>
  res.json({ success: true, message: 'Task Management API is running', docs: '/api-docs', dashboard: '/app' }))

app.use('/api/auth', authRoutes)
app.use('/api/tasks', taskRoutes)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))
app.use('/app', express.static(path.join(__dirname, 'public')))

app.use(notFound)
app.use(errorHandler)

module.exports = app
