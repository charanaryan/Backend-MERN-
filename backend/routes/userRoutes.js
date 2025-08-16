const express = require('express');
const router = express.Router();
const {createUser, readUser, updateUser, deleteUser, loginUser, logoutUser} = require('../controllers/userController');

router.post('/',createUser);
router.post('/login',loginUser);
router.get('/logout',loginUser)
router.get('/',readUser);
router.put('/:id',updateUser);
router.delete('/:id',deleteUser);

module.exports = router;