const express=require("express");
const cors=require("cors");
const{MongoClient}=require("mongodb");

const app=express();
app.use(cors());
app.use(express.json());

app.post("/save",(req,res)=>{
      const url ="mongodb+srv://dhanshreedhotre913_db_user:yGFn1oJS7p7Rg1uW@ss30dec25.oct7xrv.mongodb.net/?appName=ss30dec25";
      const con=new MongoClient(url);
      const db=con.db("ss30dec25");
      const coll=db.collection("student");
      const doc={"name":req.body.name,"company":req.body.company, "ctc":req.body.ctc};
     coll.insertOne(doc)
     .then(response=>{
          res.send(response);
      })
      .catch(error=>{
           res.send(error);
       })
    })

  app.listen(9000,()=>{console.log("ready to serve @9000");})
