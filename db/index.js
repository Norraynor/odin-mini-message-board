const fs = require("fs");
const pg = require("pg");
const url = require("url");
require("dotenv").config();

const config = {
	user: process.env.REMOTEDB_USER,
	password: process.env.REMOTEDB_PASS,
	host: "learndb-norraynor-5f66.i.aivencloud.com",
	port: 22527,
	database: "defaultdb",
	ssl: {
		rejectUnauthorized: true,
		ca: fs.readFileSync("./ca.pem").toString(),
	},
};

const client = new pg.Client(config);
client.connect(function (err) {
	if (err) throw err;
	client.query("SELECT VERSION()", [], function (err, result) {
		if (err) throw err;

		console.log(result.rows[0].version);
		client.end(function (err) {
			if (err) throw err;
		});
	});
});
const SQL = `
CREATE TABLE IF NOT EXISTS messages (
  id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
  username VARCHAR ( 255 ),
  message TEXT NOT NULL,
  added TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

INSERT INTO messages (username, message) 
VALUES
  ('Bryan', 'Hello, world!'),
  ('Odin', 'Greetings from Odin!'),
  ('Damon', 'Damon here!');
`;
async function main() {
	console.log("seeding...");
	const client = new pg.Client(config);
	await client.connect();
	await client.query(SQL);
	await client.end();
	console.log("done");
}

main();
