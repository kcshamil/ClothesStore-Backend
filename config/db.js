const mongoose = require('mongoose')
// get connection string from .env file
const connectionString = process.env.DBCONNECTION

mongoose.connect(connectionString).then(res=>{
    console.log("MongoDb connection successfull");    
}).catch(err=>{
    console.log("DataBase Connection Failed!!");
    console.log(err);
})