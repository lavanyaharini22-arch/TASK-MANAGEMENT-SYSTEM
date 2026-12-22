require('dotenv').config()
const app = require('./app')
const connectDB = require('./config/db')

const PORT = process.env.PORT || 5000

if (process.env.NODE_ENV === 'production' && !process.env.JWT_SECRET) {
  console.error('JWT_SECRET must be set in production')
  process.exit(1)
}

connectDB().then(() => {
  const server = app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`)
    console.log(`API docs:  http://localhost:${PORT}/api-docs`)
    console.log(`Dashboard: http://localhost:${PORT}/app`)
  })
  server.on('error', (err) => {
    console.error(err.code === 'EADDRINUSE' ? `Port ${PORT} is already in use. Change PORT in .env` : err.message)
    process.exit(1)
  })
  process.on('unhandledRejection', (err) => {
    console.error('Unhandled rejection:', err)
    server.close(() => process.exit(1))
  })
})
