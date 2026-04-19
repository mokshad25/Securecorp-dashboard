const express = require("express")
const router = express.Router()
const db = require("../db")

router.get("/stats",(req,res)=>{

const stats={}

db.query("SELECT COUNT(*) AS totalUsers FROM users",(e,r)=>{

if(e) return res.json({error:e})

stats.totalUsers=r[0].totalUsers

db.query("SELECT COUNT(*) AS failedLogins FROM login_attempts",(e,r)=>{

if(e) return res.json({error:e})

stats.failedLogins=r[0].failedLogins

db.query("SELECT COUNT(*) AS securityAlerts FROM security_alerts",(e,r)=>{

if(e) return res.json({error:e})

stats.securityAlerts=r[0].securityAlerts

db.query("SELECT COUNT(*) AS documentsAccessed FROM access_logs",(e,r)=>{

if(e) return res.json({error:e})

stats.documentsAccessed=r[0].documentsAccessed

db.query(
"SELECT alert_type, COUNT(*) AS count FROM security_alerts GROUP BY alert_type",
(e,r)=>{

if(e) return res.json({error:e})

stats.alertDistribution=r

res.json(stats)

})

})

})

})

})

})

module.exports = router