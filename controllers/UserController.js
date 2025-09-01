const User = require("../models/User");
const Student=require("../models/Student");
const bcrypt = require("bcrypt");
async function addUser(req, res) {
  try {
    console.log(req.body, "req.body");
    let user = new User(req.body); //in the user there are 5 fields
    
    let encryptedPassword = bcrypt.hashSync(req.body.password, 10);
    console.log(encryptedPassword, "encryptedPassword");
    user.password = encryptedPassword;
    await user.save();
    console.log("data saved sucessfully");
    res.redirect("/");
  } catch (err) {
    console.log(err);
  }
}
async function doLogin(req, res) {      //admin or student login krega tb bhi chlega 
  try {
    console.log(req.body, "req.body");       //req.body me 2 field aayegi emails and passw.
    let user = await User.findOne({ email: req.body.email });
    console.log(user);
    if (user) {
      let validpassword = await bcrypt.compare(req.body.password, user.password); //req.body ispassword which is written by us ,user.password is encrypt password which is comapred by aftyer the decrypted
      if (validpassword) { 
        if(user.userType==='Admin'){
          let students=await Student.find({});
          res.render('welcomeadmin.ejs',{
          students:students
        });
       } else {
        res.render('welcomestudent');
       }
       }else{
        res.end("<h1> invalid email/password");
      }
    } else {
      res.end("<h1> User does not exist");
    }
  } catch (err) {
    console.log(err);
  }
}
module.exports = {
  addUser,
  doLogin
};
