const express = require('express');
const router = express.Router();
const{body} = require('express-validator')
const userController = require('../controller/user.controller');

router.post('/register',[
    body('email').isEmail().withMessage('Invalid Email'),
    body('fullname.firstname').isLength({min:3}).withMessage('first name must be grater that 3 char'),
    body('password').isLength({min:6}).withMessage("password must be greater than 6"),
],
   userController.registerUser
)

module.exports = router;