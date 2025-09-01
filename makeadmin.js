//signup krnr kee baad admin ek bnega or student 9 outof 10 
const User = require("./models/User");
const bcrypt = require('bcrypt');
async function makeAdmin() {
  try {
    let user = await User.findOne({ email: "sonu123@gmail.com" });
    if (user) {
      console.log("user updated...");
    } else {
      user = new User();
      user.firstName = "sonu";
      user.lastName = "kumar";
      user.email = "sonu123@gmail.com";
      let encryptedPassword = bcrypt.hashSync("123456", 10);
      user.password = encryptedPassword;
      user.userType = "Admin";
      await user.save();
      console.log("user saved sucessfully....");
    }
  } catch (err) {
    console.log(err);
  }
}
module.exports = makeAdmin;
