const express = require('express');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Custom Middleware
app.use((req, res, next) => {
    console.log(`Request Method: ${req.method}`);
    next();
});

// Student Array
let students = [
    {
        id: 1,
        name: "Mona",
        department: "CSE"
    },
    {
        id: 2,
        name: "Arun",
        department: "IT"
    }
];

// GET - Fetch all students
app.get('/students', (req, res) => {
    res.json(students);
});

// POST - Add new student
app.post('/students', (req, res) => {
    const newStudent = {
        id: students.length + 1,
        name: req.body.name,
        department: req.body.department
    };

    students.push(newStudent);

    res.status(201).json({
        message: 'Student added successfully',
        student: newStudent
    });
});

// PUT - Update student details
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    student.name = req.body.name || student.name;
    student.department = req.body.department || student.department;

    res.json({
        message: 'Student updated successfully',
        student
    });
});

// DELETE - Delete student
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    const deletedStudent = students.splice(index, 1);

    res.json({
        message: 'Student deleted successfully',
        deletedStudent
    });
});

app.get('/', (req, res) => {
    res.send('Student Management API Running');
});

// Server Running on Port 3000
app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});
