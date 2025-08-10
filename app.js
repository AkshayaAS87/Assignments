const express=require("express");
const app=express();
require('dotenv').config()
const port=process.env.port
app.set('view engine','ejs')
const path=require('path');
const methodOverride=require("method-override");
 app.use(methodOverride('_method'))
app.set('views',path.join(__dirname,'views'))
 app.use(express.urlencoded({extended:true}));
app.use(express.json());
const employeeModel= require('./models/employeeModels')

const connectDB = require("./connection ");

app.use(express.static(path.join(__dirname,'public')));
app.use(express.static('public'));

const navbar=[{link:'/basic',name:"Home"},
    {link:'/basic/form',name:'addemployee'}
]
const basicroutes=require('./routes/employeeRoutes')(navbar);
app.use('/basic',basicroutes)
connectDB()





app.listen(port,()=>
    console.log(`server is running at ${port}`)

);
