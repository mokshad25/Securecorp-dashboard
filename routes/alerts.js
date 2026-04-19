const express = require("express")
const router = express.Router()
const db = require("../db")

router.get("/", (req,res)=>{

const query = `
SELECT 
alert_id,
user_id,
alert_type,
alert_description,
alert_time
FROM security_alerts
ORDER BY alert_time DESC
LIMIT 20
`

db.query(query,(err,result)=>{

if(err){
console.log(err)
return res.json([])
}

res.json(result)

})

})

module.exports = router
