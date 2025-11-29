const express = require("express");

const app = express();

const port = 9000;

app.set("view engine", "ejs");

app.use(express.urlencoded());

const myarr = [
  {
    id: 1,
    name: "Ganesh",
    city: "Mumbai",
  },
  {
    id: 2,
    name: "Ma",
    city: "Surat",
  },
  {
    id: 3,
    name: "Mahadev",
    city: "Kailash",
  },
];

app.get("/",(req,res)=>{
  res.render("home");
})

app.get("/show", (req, res) => {
  res.render("show", { myarr });
});

// read
app.get("/add", (req, res) => {
  res.render("form");
});

// create
app.post("/add", (req, res) => {
  // myarr.push(req.body)
  const newArr = {
    id: Number(req.body.id),
    name: req.body.name,
    city: req.body.city,
  };
  myarr.push(newArr);
  res.redirect("/show");
});

// delete
app.get("/delete/:id", (req, res) => {
  const idToDelete = Number(req.params.id);

  const updatedArr = myarr.filter((item) => item.id !== idToDelete);

  myarr.length = 0;
  myarr.push(...updatedArr);

  res.redirect("/show");
});

// edit
app.get("/edit/:id", (req, res) => {
  const idToUpdate = Number(req.params.id);

  const object = myarr.find((item) => item.id === idToUpdate);

  console.log(object);

  res.render("edit", { object });
});

// update
app.post("/update/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = myarr.findIndex((item) => item.id === id);

  myarr[index].name=req.body.name;
  myarr[index].city=req.body.city;

  res.redirect("/show")

});

app.listen(port, (err) => {
  if (err) {
    console.log("Server not started...");
  }
  console.log("Server Started on port : ", port);
});
