const express = require('express')
const dotenv  = require('dotenv')
const cors = require('cors')
dotenv.config()
const app = express();
const PORT = process.env.PORT || 3000
app.use(cors({
  origin: 'http://localhost:5173'
}));


require('./models/dbConnection');

const authRoute = require('./routes/authRouter')



app.use('/auth' , authRoute)

app.listen(PORT , ()=>{
    console.log(`server listening on Port ${PORT}`)
})