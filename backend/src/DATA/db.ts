import Database from "better-sqlite3";

//Create or Connect to a Database
const db = new Database("mydatabase.db");

// Execute a query to create a table
db.prepare(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    firstName TEXT NOT NULL,
    lastName TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    address TEXT NOT NULL,
    addressNumber INTEGER,
    birthDay TEXT NOT NULL,
    gender TEXT,
    password TEXT NOT NULL
  )
`).run()

/* 
const allUsers = db.prepare("SELECT * FROM users")
const resultAllUsers = allUsers.all() //array of all users
console.table(resultAllUsers);//show in console table with
*/
console.log("Users table created or already exists.");

export interface User{
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  address: string;
  addressNumber: number;
  birthDay: string;
  gender: "M" | "W" | "unknown";
  password: string;
}

export function addUser(User: any) {
  const result = db.prepare(`
    INSERT INTO users 
      (firstName, lastName, email, address, addressNumber, birthDay, gender, password)
    VALUES 
      (@firstName, @lastName, @email, @address, @addressNumber, @birthDay, @gender, @password)
  `);
  return result.run(User);
}


export function getUsers(): User[] {
  const stmt = db.prepare("SELECT * FROM users");
  return stmt.all() as User[];
}


export function getUserById(id: number) {
  const stmt = db.prepare("SELECT * FROM users WHERE id = ?");
  return stmt.get(id); 
}

export function deleteUser(id: number) {
  const stmt = db.prepare("SELECT * FROM users WHERE id = ?");
stmt.run(1);
console.log(`user ${id} deleted successfuly`)
}

// Close the database connection


