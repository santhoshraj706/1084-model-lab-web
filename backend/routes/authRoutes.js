const express = require('express');
const router = express.Router();
const { register, login } = require('../controllers/authController');

router.post('/register', register);
router.post('/login', login);

module.exports = router;


/*Request comes in to http://localhost:5000/api/auth/login.
server.js sees /api/auth and hands the request to this file.
This file sees /login and hands the request to the login function in authController.js.
authController.js checks the database and sends a response back to the user.*/