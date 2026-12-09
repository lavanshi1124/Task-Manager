const router = require('express').Router();
const { createTask, getAllTasks, getTaskById, updateTask, deleteTask } = require('../controllers/TaskController');

router.post('/',createTask);

router.get('/',getAllTasks);

router.get('/:id',getTaskById);

router.put('/:id',updateTask);

router.delete('/:id',deleteTask);


module.exports = router;