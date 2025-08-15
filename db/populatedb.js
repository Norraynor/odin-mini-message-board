#! /usr/bin/env node

const { Client } = require("pg");
require("dotenv").config();
const pool = require("./pool");

const SQL = `
DROP TABLE IF EXISTS messages;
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
	const client = await pool.connect();
	// const client = new Client({
	// 	connectionString: `postgresql://${process.env.ROLE_NAME}:${process.env.ROLE_PASSWORD}@localhost:5432/messages`,
	// });
	await client.query(SQL);
	client.release();
	pool.end();
	console.log("done");
}

main();

// # populating local db
// node db/populatedb.js <local-db-url>

// # populating production db
// # run it from your machine once after deployment of your app & db
// node db/populatedb.js <production-db-url>
