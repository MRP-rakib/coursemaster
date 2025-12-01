const router = require('express').Router()
const {SignUpController} = require('../controllers/authController')
router.post('/signup',SignUpController)
// router.post('/signin',)
// router.get('/profile',)
// router.delete('/profile',)
// router.patch('/profile',)
// router.put('/profile',)

module.exports= router