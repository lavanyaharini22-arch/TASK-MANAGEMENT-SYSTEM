// OpenAPI 3 spec shown at /api-docs
const json = (schema) => ({ content: { 'application/json': { schema } } })
const obj = (properties) => ({ type: 'object', properties })
const str = (extra = {}) => ({ type: 'string', ...extra })
const idParam = { name: 'id', in: 'path', required: true, schema: str() }
const q = (name, schema) => ({ name, in: 'query', schema })
const secured = [{ bearerAuth: [] }]
const res = (description) => ({ description })

const taskBody = obj({
  title: str({ example: 'Complete Node.js Assignment' }),
  description: str({ example: 'Build a REST API using Express' }),
  status: str({ enum: ['Pending', 'In Progress', 'Completed'] }),
  priority: str({ enum: ['Low', 'Medium', 'High'] }),
  category: str({ enum: ['Personal', 'Work', 'Study', 'Health', 'Other'] }),
  dueDate: str({ format: 'date', example: '2026-12-10' }),
})

module.exports = {
  openapi: '3.0.0',
  info: { title: 'Task Management API', version: '1.0.0', description: 'Register, log in, click Authorize and paste the token.' },
  components: { securitySchemes: { bearerAuth: { type: 'http', scheme: 'bearer', bearerFormat: 'JWT' } } },
  paths: {
    '/api/auth/register': { post: { tags: ['Auth'], summary: 'Register', requestBody: json(obj({ name: str(), email: str(), password: str() })), responses: { 201: res('Registered'), 400: res('Invalid input') } } },
    '/api/auth/login': { post: { tags: ['Auth'], summary: 'Login', requestBody: json(obj({ email: str(), password: str() })), responses: { 200: res('Token returned'), 401: res('Invalid credentials') } } },
    '/api/auth/me': { get: { tags: ['Auth'], summary: 'Current user', security: secured, responses: { 200: res('OK'), 401: res('Unauthorized') } } },
    '/api/tasks': {
      post: { tags: ['Tasks'], summary: 'Create task', security: secured, requestBody: json(taskBody), responses: { 201: res('Created'), 400: res('Invalid input') } },
      get: {
        tags: ['Tasks'], summary: 'List tasks with filters, search, sort and pagination', security: secured,
        parameters: [
          q('status', str({ enum: ['Pending', 'In Progress', 'Completed'] })),
          q('priority', str({ enum: ['Low', 'Medium', 'High'] })),
          q('category', str({ enum: ['Personal', 'Work', 'Study', 'Health', 'Other'] })),
          q('search', str()), q('overdue', str({ enum: ['true'] })),
          q('sort', str({ enum: ['latest', 'oldest', 'due', 'dueDesc'] })),
          q('page', { type: 'integer' }), q('limit', { type: 'integer' }),
        ],
        responses: { 200: res('OK'), 400: res('Invalid query') },
      },
    },
    '/api/tasks/stats': { get: { tags: ['Tasks'], summary: 'Task summary counts', security: secured, responses: { 200: res('OK') } } },
    '/api/tasks/{id}': {
      get: { tags: ['Tasks'], summary: 'Get one task', security: secured, parameters: [idParam], responses: { 200: res('OK'), 400: res('Invalid ID'), 404: res('Not found') } },
      patch: { tags: ['Tasks'], summary: 'Update task', security: secured, parameters: [idParam], requestBody: json(taskBody), responses: { 200: res('Updated'), 400: res('Invalid'), 404: res('Not found') } },
      delete: { tags: ['Tasks'], summary: 'Delete task', security: secured, parameters: [idParam], responses: { 200: res('Deleted'), 404: res('Not found') } },
    },
  },
}
