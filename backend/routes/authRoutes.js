const express = require('express');
const router = express.Router();
const upload = require('../config/multer');
const { uploadProfileImage } = require('../controllers/authController');
const { register, login, getUser, updateUser, deleteUser } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);
router.get('/users', getUser);           // Changed from '/getUsers' to '/users'
router.put('/user/:id', updateUser);
router.delete('/user/:id', deleteUser);
router.post('/upload/:id', upload.single("image"), uploadProfileImage);

module.exports = router;
