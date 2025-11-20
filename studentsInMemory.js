const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());  // taki frontend backend ko call kr sake..
app.use(express.json());

// In-memory students list 
let students = [
  { id: 1, name: "Amit", marks: 85 }
];

// 1) GET /students → return all students
app.get("/students", (req, res) => {
  res.json(students);
});

// 2) POST /students → add new student
app.post("/students", (req, res) => {
  const { name, marks } = req.body;

  const newStudent = {
    id: students.length + 1,
    name,
    marks
  };

  students.push(newStudent);

  res.json(newStudent);
});

// 3) GET /students/:id → return a student by ID
app.get("/students/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json(student);
});

// Start server
app.listen(3001, () => console.log("Student server running on port 3001"));


//developer:Krishna Kant Jena
