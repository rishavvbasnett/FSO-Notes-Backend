import express from "express";
import cors from 'cors'

const app = express();
app.use(express.json());
app.use(cors())

let notes = [
  {
    id: 1,
    content: "Note 1 fetched from Backend",
    important: true,
  },
  {
    id: 2,
    content: "Browser can execute only JavaScript",
    important: false,
  },
  {
    id: 3,
    content: "GET and POST are the most important methods of HTTP protocol",
    important: true,
  },
];

app.get("/", (req, res) => {
  res.send("<h1>Welcome to the Backend Server</h1>");
});

app.get("/api/notes", (req, res) => {
  res.json(notes);
});

app.get("/api/notes/:id", (req, res) => {
  const id = req.params.id;
  const requestedNote = notes.find((note) => String(note.id) === id);
  res.json(requestedNote);
});

app.post("/api/notes", (req, res) => {
  const sentNote = req.body;
  sentNote.id = generateId();
  notes.append(sentNote);
  res.json(sentNote);
});

const generateId = () => {
  return Math.floor(Math.random() * 100000);
};

app.listen(3001);
