const jwt = require('jsonwebtoken')

const secret = () => process.env.JWT_SECRET || 'dev-only-secret-change-me'

exports.signToken = (id) =>
  jwt.sign({ id }, secret(), { expiresIn: process.env.JWT_EXPIRES_IN || '7d' })

exports.verifyToken = (token) => jwt.verify(token, secret())
