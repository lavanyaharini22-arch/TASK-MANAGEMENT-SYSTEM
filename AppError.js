// Error with an HTTP status code, handled by errorMiddleware
class AppError extends Error {
  constructor(message, statusCode = 500) {
    super(message)
    this.statusCode = statusCode
  }
}
module.exports = AppError
