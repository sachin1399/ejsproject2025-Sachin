const express=require('express');
const multer=require('multer');
const StudentController=require('../controllers/StudentController')
const router=express.Router();

const upload=multer({
   storage: multer.diskStorage({}),   //it is use for the uploading the file and it is a middle ware
   limits: {fileSize:10*1024*1024},
});

router.post('/add/student',upload.single('studentImage'),(req,res)=>{                      //controller me controll hoga ye ,,callback use ho rha hai yaha,,it will chek routes is correct or not if yes then single image uthayega
   StudentController.addstudent(req,res);
});
router.get('/delete/student/:_id',(req,res)=>{ //delete controller krega 
   StudentController.deleteStudent(req,res);       //after controller ,delete krne ke liye 
})
router.get('/edit/student/page/:_id',(req,res)=>{
    StudentController.openEditpage(req,res);
})
router.post('/edit/student/:_id',(req,res)=>{
   StudentController.editStudent(req,res);
})
module.exports=router;1