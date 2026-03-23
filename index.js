// import express,dotenv,cors,routing,db.js
// Loads .ev file contents into process,env by default
const express = require('express')
require('dotenv').config()
const cors = require('cors')
const router = require("./routes/routing")
require("./config/db")

// create server using express
const royalfitServer = express()
// enable cors in express server
royalfitServer.use(cors())
// add json parser to server
royalfitServer.use(express.json())
// use router in server
royalfitServer.use(router)
// enable static files
royalfitServer.use('uploads',express.static('./uploads'))
// create port where server should listen in web
const PORT = 3000
// server listen in that port
royalfitServer.listen(PORT,()=>{
  console.log("Royalfit Server Started...And Waiting for Client Request");

  royalfitServer.get('/',(req,res)=>{
    res.status(200).send(`<h1>Royalfit Server Started...And Waiting for Client Request<h1/>`)
  })
})
