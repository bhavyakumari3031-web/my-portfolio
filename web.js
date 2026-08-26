import express from "express";
import route from "./routes/route.js";
import connectDB from "./db/db.js";
import bodyParser from "body-parser";
import path from "path";
const app=express();
const port=process.env.PORT||5000;
const DATABASEURL = process.env.DATABASEURL||'mongodb://localhost:27017/';

//database connection
connectDB(DATABASEURL)

//body-parser
app.use(bodyParser.urlencoded())

//setup ejs template
app.set('views','./views');
app.set('view engine','ejs');

//setup static file
app.use('/assets',express.static(path.join(process.cwd())))

//route
app.use('/',route)

app.listen(port,()=>{
    console.log(`Server is running at http://localhost:${port}`)
})
