const PORT = process.env.PORT || 3000;
const express = require("express");
const app = express();
const path = require("node:path");
require("dotenv").config();
const indexRouter = require("./routes/indexRouter");

const { body, validationResult } = require("express-validator");

// [
// 	body("message", "Message must be at least 1 character long")
// 		.isLength({ min: 1 })
// 		.optional({ values: "falsy" }),
// ];
// const controller = (req, res, next) => {
// 	const errors = validationResult(req);
// 	if (!errors.isEmpty()) {
// 		return res.status(400).render("index", {
// 			errors: errors.array(),
// 		});
// 	}

// 	// do stuff if successful
// 	res.redirect("/success");
// };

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
