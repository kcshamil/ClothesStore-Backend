const express        = require('express');
const authController = require('../controller/authController');
const authMiddleware = require('../middlewares/authMiddleware');


const router = new express.Router();
// register
router.post('/register', authController.registerController);
// login
router.post('/login', authController.loginController);

router.post("/google-login", authController.googleLoginController);

module.exports = router;