const {googleLogin} = require('../controller/authController')

const express = require('express')
const router = express.Router()


router.get('/test' , (req,res)=>{
    console.log("test working")
})

router.get('/google' , googleLogin)

module.exports = router