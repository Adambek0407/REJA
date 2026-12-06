console.log("Web Serverni boshlash");
const express = require("express");
const res = require("express/lib/response");
const app = express();

//  MongoDB chaqirish
const db = require("./server").db();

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
  // TODO: code with db here
});

app.get("/", function (req, res) {
  res.render("reja");
});

module.exports = app;