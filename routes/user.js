const express=require('express')
const router=express.Router();
const UserController=require('../controllers/UserController');

//http://localhost:3000          //routes will be home page from this url

router.get('/',(req,res)=>{
    res.render('home');
})
router.get('/user/signup',(req,res)=>{
    res.render('signup');
})
router.get('/addstudent',(req,res)=>{
    res.render('loginstd');
})
router.post('/add/user',(req,res)=>{
    UserController.addUser(req,res)
})
router.post('/login',(req,res)=>{
    UserController.doLogin(req,res)
})
router.get('/student/add/page',(req,res)=>{
    res.render('addstudent');
})

module.exports=router;