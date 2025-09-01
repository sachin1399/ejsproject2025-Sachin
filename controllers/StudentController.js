// const Student=require('../models/Student');
// const cloudinary=require('cloudinary').v2;

// async function addstudent(req,res){
//     try{
//     //    console.log(req.body,'req.body')
//     //    console.log(req.file,'req.file..') 
//        let result;
//        if(req.file){
//         cloudinary.config({
//             cloud_name:'dxlakqbc7',
//             api_key:'173248549685259',
//             api_secret:'3ynmu2Fzdh9gqvH632S1sMXoMHw'
//         })
//          //for the third party it is necessary to apply await

//         result = await cloudinary.uploader.upload(req.file.path);         //this is a method ,,ye file jhaa per hai waha se file laa rha hai,
//       //  console.log(result);                //cloudinary se bahut sare filed aayi hai usme s eke url field bhi aayegi                                                       
//        }
//         let student=new Student(req.body);
//         if(req.file){
//             student.studentImage = result.secure_url;
//         }

//        await student.save();
//       // console.log("data base updated..");
//        let students = await Student.find({});  //all students nikale ye hai 
//        res.render('studentlist',{        //for making the table list of students 
//           students:students    //first is key and second one is value and in second all std are store 
//        });
//     }catch(err){
//         console.log(err);
//     }
// }
// async function deleteStudent(req,res){   //delete ke liye which is in routes 
//    try{
//     let studentId = req.params._id;
//    // console.log(studentId,'deleteStudent')
//     await Student.deleteOne({_id: studentId});
//     let students = await Student.find({});
//     res.render('welcomeadmin',{
//          students:students
//     })
//    }catch(err){
//     console.log(err)
//    }
// }
// async function openEditpage(req,res){
//     try{
//         let studentId=req.params._id;            // paramter se id le rhe hai
//         let student=await Student.findOne({_id: studentId});   //ek ek student ki id find krga 
//         if(student){
//             res.render('studenteditpage.ejs',{
//                 student:student
//             })
//         }else{
//             res.render('loginstd');
//         }
//     }catch(err){
//         console.log(err);
//     }
// }
// // /edit/student/:_id   routes of the editstudent
// async function editStudent(req,res){
//     try{
//        const studentId=req.params._id;
//        //console.log(studentId + "studentID");
//        let student=await Student.findOne({_id: studentId});
//        if(student){
//         //console.log(req.body,"req.body");
//         student.rollNo=req.body.rollNo;   //pehla rollNo present wala rollno. hai and second updated wala  same as it is in the below of code 
//         student.studentName=req.body.studentName;
//         student.fatherName=req.body.fatherName;
//         student.course=req.body.course;
//         student.branch=req.body.branch;
//         student.yearOfAdmission=req.body.yearOfAdmission;
//         await student.save();
//         let students=await Student.find({});
//         res.render('welcomeadmin',{
//             students:students
//         })

//        }else{
//         res.end("student not found");
//        }
//     }catch(err){
//         console.log(err)
//     }
// }
// module.exports={
//     addstudent,
//     deleteStudent,
//     openEditpage,
//     editStudent
// }
const Student = require('../models/Student');
const cloudinary = require('cloudinary').v2;
// exports.showStudentList = async (req, res) => {
//     try {
//         const students = await Student.find();
//         res.render('welcomeadmin', { students });
//     } catch (error) {
//         console.error(error);
//         res.status(500).send('Server Error');
//     }
// };
async function addStudent(req, res) {
    try {
        // console.log(req.body, 'req.body');
        // console.log(req.file, 'req.file..');
        let result;
        if (req.file) {
            cloudinary.config({
                cloud_name: 'druxjpew7',
                api_key: '697567968539423',
                api_secret: '6jPDtK5eqdeRcSeCxXXvLTX-axs'
            })
             result = await cloudinary.uploader.upload(req.file.path);
            // console.log(result);
        }
        let student = await new Student(req.body);
        if (req.file) {
            student.studentImage = result.secure_url;
        }
        await student.save();
        // console.log("data base updated...");
        let students = await Student.find({});
        res.render('studentlist', {
            students: students
        });
    } catch (err) {
        console.log(err);
    }
};
async function deleteStudent(req, res) {
    try {
        let studentId = req.params._id;
        // console.log("studentId", studentId);
        await Student.deleteOne({ _id: studentId });
        let students = await Student.find({});
        res.render('welcomeadmin');
        students = students;
    } catch (err) {
        console.log(err);
    }
};
async function openStudentPage(req, res) {
    try {
        let studentId = req.params._id;
        let student = await Student.findOne({ _id: studentId });
        if (student) {
            res.render('studenteditpage', {
                student: student
            })
        } else {
            res.render('home');
        }
    } catch (err) {
        console.log(err);
    }

};
async function editStudent(req, res) {
    try {
        let studentId = req.params._id;
        // console.log(studentId + 'studentId');
        let student = await Student.findOne({ _id: studentId });
        if (student) {
            console.log(req.body, "req.body");
            student.rollNo = req.body.rollNo;
            student.studentName = req.body.studentName;
            student.fatherName = req.body.fatherName;
            student.course = req.body.course;
            student.branch = req.body.branch;
            student.yearOfAdmission = req.body.yearOfAdmission;
            await student.save();
            let students = await Student.find({});
            res.render('welcomeadmin', {
                students: students
            })
        } else {
            res.end('student not found');
        }
    } catch (err) {
        console.log(err)
    }

}



module.exports = {
    addStudent,
    deleteStudent,
    openStudentPage,
    editStudent,

}