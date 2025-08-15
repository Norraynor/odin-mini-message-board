const { Router } = require("express");
const indexRouter = Router();
const {
	showMessage,
	getMessages,
	postMessage,
} = require("../controllers/messagesController");

// const messages = [
// 	{
// 		text: "Hi there!",
// 		user: "Amando",
// 		added: new Date(),
// 	},
// 	{
// 		text: "Hello World!",
// 		user: "Charles",
// 		added: new Date(),
// 	},
// ];
let currentMessage = null;

indexRouter.get(
	"/showMessage/:id",
	showMessage
	// (req, res) => {
	// 	if (!currentMessage) {
	// 		return res.status(404).send("No message found.");
	// 	}
	// 	res.render("showMessage", { title: "Message Details", currentMessage });
	// }
);
indexRouter.get("/new", (req, res) => {
	res.render("form", { title: "New message!" });
});
indexRouter.get(
	"/",
	getMessages
	// (req, res) => {
	//res.render("index", { title: "Mini Message Board" });
	// res.send("Mini message board!");
	// res.render("index", { title: "Mini message board!", messages });
	// }
);
indexRouter.post(
	"/new",
	postMessage
	// (req, res) => {
	// const { messageAuthor, messageText } = req.body;
	// if (!messageAuthor || !messageText) {
	// 	return res.status(400).send("Both user and text are required.");
	// }
	// messages.push({ username: messageAuthor, message: messageText, added: new Date() });
	// res.redirect("/");
	// }
);
indexRouter.post("/", (req, res) => {
	const { id } = req.body;
	if (!id) {
		return res.status(400).send("ID is required.");
	}
	currentMessage = {
		id,
	};
	res.redirect("/showMessage");
});

module.exports = indexRouter;
