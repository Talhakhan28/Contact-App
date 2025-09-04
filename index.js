import express from "express"

const app = express()
const PORT =process.env.PORT

import { connectDB } from "./config/database.js";
import ContactRouters from "./routes/contacts.routes.js";
import Contact from "./models/contacts.model.js"


connectDB();
//Middlewares
app.set('view engine', 'ejs')
app.use(express.urlencoded({extended:false}))

app.use(express.static("public"));


//--------Route
app.use("/", ContactRouters)

app.listen(PORT,()=>{
    console.log(`Successfully Connected ${PORT}`)
})


