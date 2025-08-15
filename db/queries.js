const pool = require("./pool");
require("dotenv").config();
const database = "messages";

async function getAllMessages() {
	const client = await pool.connect();
	// const resp = await client.query(`SELECT * FROM messages`);
	// console.log(resp);
	const { rows } = await client.query(`SELECT * FROM ${database}`);
	return rows;
}

async function insertMessage(username, message) {
	await pool.query(
		`INSERT INTO ${database} (username, message) VALUES ($1, $2)`,
		[username, message]
	);
}
async function getMessageById(id) {
	const { rows } = await pool.query(`SELECT * FROM ${database} WHERE id = $1`, [
		id,
	]);
	return rows[0];
}

async function getPgVersion() {
	const client = await pool.connect();
	try {
		const result = await client.query("SELECT version()");
		console.log(result.rows[0]);
	} finally {
		client.release();
	}
}
module.exports = {
	getAllMessages,
	insertMessage,
	getMessageById,
};
