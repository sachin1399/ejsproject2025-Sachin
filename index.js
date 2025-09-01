//ENTRYYYYYYY FILEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEEE
const express = require('express');
const app = express();
app.use(express.json());
const path = require('path');
const connect = require('./connection'); // ye connection se inport ki ha
const user = require('./routes/user');  //ye file routes se import ki ha 
const student=require('./routes/student');
const makeAdmin = require('./makeadmin');
app.use(express.urlencoded({ extended: false})); //ye data ko lene ke liye ha 
app.use(express.static('public'))     //image access 
app.use(user);
app.use(student);

connect();
makeAdmin();

app.set("view engine", "ejs");
app.set("views",path.join(__dirname,"/views")); //join ki jagha resolve bhi rakh sakte ha .

app.listen("3000", ()=>{
    console.log("server is running on port 3000");
})