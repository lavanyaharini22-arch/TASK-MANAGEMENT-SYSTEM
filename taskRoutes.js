const router = require('express').Router()
const c = require('../controllers/taskController')
const { protect } = require('../middleware/authMiddleware')

router.use(protect) // every task route needs a valid token

router.route('/').post(c.createTask).get(c.getTasks)
router.get('/stats', c.getStats) // must stay above /:id
router.route('/:id').get(c.getTask).patch(c.updateTask).delete(c.deleteTask)

module.exports = router
