const mongoose = require('mongoose')
const dotenv = require('dotenv')

dotenv.config()

const DB_URL = process.env.DB_URL

mongoose.connect(DB_URL).then(()=>console.log("mongo db connected ")).catch((err)=>console.log(err))