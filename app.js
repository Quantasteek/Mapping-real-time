import e from "express";
import http from "http";
import { Server } from "socket.io";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = e();

const server = http.createServer(app);
const io = new Server(server);

app.set("view engine", "ejs");
app.use(e.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
    console.log("user connected");
});

app.get("/", (req, res) => {
    res.render("index");
});

server.listen(3000, () => {
    console.log("server started on port 3000");
});
