const mongoose = require("mongoose");
//Write missing code here
mongoose.connect("mongodb+srv://saeemmulanthala:saeemmohamed@cluster0.yo9odwc.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0")

  .then(() => {
    console.log("Connected to DB");
  })
  .catch((error) => {
    console.log(error);
  })
