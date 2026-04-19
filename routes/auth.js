const express = require("express")
const router = express.Router()
const db = require("../db")
const crypto = require("crypto")

router.post("/login", (req,res)=>{

const {email,password} = req.body

const hash = crypto.createHash("sha256").update(password).digest("hex")

db.query(
"SELECT * FROM users WHERE email=?",
[email],
(err,result)=>{

if(err){
console.log(err)
return res.status(500).json({success:false})
}

if(result.length === 0){
return res.json({
success:false,
message:"User not found"
})
}

const user = result[0]

if(user.password_hash !== hash){
return res.json({
success:false,
message:"Invalid password"
})
}

res.json({
success:true,
user:{
id:user.user_id,
name:user.name,
role:user.role_id
}
})

})

})

module.exports = router