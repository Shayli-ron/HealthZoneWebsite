import express from "express";
import cors from "cors";
import { getUsers } from "./DATA/db.ts";
const app = express();
const port = 3000;
app.use(cors());
app.use(express.json());
app.get("/api/users", (req, res) => {
    const users = getUsers();
    res.json(users);
});
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
//# sourceMappingURL=server.js.map