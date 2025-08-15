const db = require("../db/queries");

async function getMessages(req, res) {
	const messages = await db.getAllMessages();
	res.render("index", { title: "Mini message board!", messages });
}

async function postMessage(req, res) {
	const { username, message } = req.body;
	if (!username || !message) {
		return res.status(400).send("Both user and text are required.");
	}
	await db.insertMessage(username, message);
	// res.status(201).json({ username, message });
	res.redirect("/");
}

async function showMessage(req, res) {
	const { id } = req.params;
	const currentMessage = await db.getMessageById(id);
	if (!currentMessage) {
		return res.status(404).send("No message found.");
	}
	console.log(currentMessage);
	res.render("showMessage", { title: "Message Details", currentMessage });
}

module.exports = {
	getMessages,
	postMessage,
	showMessage,
};
