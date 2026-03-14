const express = require("express")
const app = express()

app.use(express.json())

let students = [
{
  id: 1,
  first_name: "Juan",
  last_name: "Perez",
  email: "juan@email.com"
}
]

// GET students
app.get("/api/students", (req, res) => {
    res.json(students)
})

// POST students
app.post("/api/students", (req, res) => {

    const student = {
        id: students.length + 1,
        first_name: req.body.first_name,
        last_name: req.body.last_name,
        email: req.body.email
    }

    students.push(student)

    res.json(student)
})

app.listen(3000, () => {
    console.log("Server running on port 3000")
})