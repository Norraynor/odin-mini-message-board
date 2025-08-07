const PORT = process.env.PORT || 3000;
const express = require("express");
const app = express();
const path = require("node:path");
const indexRouter = require("./routes/indexRouter");

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
// app.get("/", (req, res) => {
// 	console.log("Hello World!");
// 	res.send("Mini message board!");
// });

app.listen(PORT, () => {
	console.log(`Mini message board Express app - listeining on port ${PORT}`);
});
