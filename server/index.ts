import express from "express";

const app = express();
const port = process.env.PORT || 3000;

app.use(express.static("../client/dist")); // used once deployed

app.get("/api/hello", (req, res) => {
    res.json({ message: "Hello from the server" });
});

app.listen(port, () => console.log(`Listening on port ${port}`));