console.log("Web Serverni boshlash");
const express = require("express");
const app = express();
const http = require("http");
const fs = require("fs");

let user;
fs.readFile("database/user.json", "utf8", (err, data) => {
  if(err) {
    console.log("ERROR", err);
  } else {
    user = JSON.parse(data)
  }
});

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
  
});

app.get('/author', (req, res) => {
  res.render("author", {user: user });
})

app.get("/", function (req, res) {
  res.render("harid");
});

const server = http.createServer(app);
let PORT = 3000;
server.listen(PORT, function () {
  console.log(`The server is running successfuly on port: ${PORT}`);
});