const express = require("express")
const router = express.Router()
const db = require("../db")

router.get("/", (req,res)=>{

const role = req.query.role

let query = "SELECT * FROM documents"

if(role === "Intern"){
query = "SELECT * FROM documents WHERE classification_level='Public'"
}

else if(role === "Employee"){
query = "SELECT * FROM documents WHERE classification_level IN ('Public','Internal')"
}

else if(role === "Manager"){
query = "SELECT * FROM documents WHERE classification_level IN ('Public','Internal','Confidential')"
}

else if(role === "Admin"){
query = "SELECT * FROM documents"
}

db.query(query,(err,result)=>{

if(err){
console.log(err)
return res.json([])
}

res.json(result)

})

})

router.post("/access",(req,res)=>{

const {user_id,doc_id}=req.body

const query=
`INSERT INTO access_logs (user_id,doc_id,action)
 VALUES (?,?,?)`

db.query(query,[user_id,doc_id,"VIEW"],(err,result)=>{

if(err){
console.log(err)
return res.json({message:"log failed"})
}

res.json({message:"access logged"})

})

})

module.exports = router