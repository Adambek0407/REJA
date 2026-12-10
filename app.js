console.log("Web Serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express();

//  MongoDB chaqirish
const db = require("./server").db();
const mongodb = require("mongodb");

// 1 Kirish code; // Expresga kirib kelayotgan ma'lumotlarga bog'liq bo'lgan kodlar
app.use(express.static("public"));
// har qanday browser dan kirib kelayotga zaproslar un public folderi ochiq(kora oladi) degan manoni beradi

app.use(express.json()); // json formatidagi datani object ga o'girib beradi
app.use(express.urlencoded({ extended: true }));

// 2  Session code
// 3 Views code
app.set("views", "views");
app.set("view engine", "ejs");

// 4 Routing code
app.post("/create-item", (req, res) => {
   console.log("user entered /create-item");
  const new_reja = req.body.reja;
  db.collection("plans").insertOne({reja: new_reja }, (err, data) => {
    res.json(data.ops[0])
  });
});

app.post("/delete-item", (req, res) => {
const id = req.body.id;
db.collection("plans").deleteOne({_id: new mongodb.ObjectId(id)}, function(err, data){
  res.json({state: "succes"});
})
});

app.post("/edit-item", (req, res) => {
  const data = req.body;
  console.log(data);
  db.collection("plans")
  .findOneAndUpdate({ _id: new mongodb.ObjectId(data.id)}, 
  { $set: {reja: data.new_input}}, 
  function (err, data) {
    res.json({state:"success"});
  });
});

app.post("/delete-all", (req, res) => {
  if(req.body.delete_all) {
    db.collection("plans").deleteMany(function(){
      res.json({state: "Hamma rejalar o'chirildi"});
    });
  }
})

app.get("/", function (req, res) {
  console.log('user entered /');
  db.collection("plans")
  .find()
  .toArray((err, data) => {
    if (err) {
      console.log(err);
      res.end("something went wrong");
    } else {
       res.render("reja", { items: data });
    }
  })
});

module.exports = app;
