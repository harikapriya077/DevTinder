const express=require("express");//getting it from node-modules

const app=express();
//creates instance of new express application
//creating web server using express
//listen to port number
//port number-what port your application will be running on
//this function is know as req handler
app.use("/test",(req,res)=>{
res.send("Hello from the test server");
});
app.use("/",(req,res)=>{
res.send("Hello from the  server");
})
app.listen(3000,()=>{
    console.log("server is successfully listening on port 3000..");
});
//in terminal run node app.js
//when
//  app.use((req,res)=>{
//res.send("Hello from the server");
//});
//in browser type"localhost:3000"-you get "Hello from the server", so now if you "localhost:3000/test" also
//you get same message "Hello from the server",

