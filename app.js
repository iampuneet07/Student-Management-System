const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

const dataFile = path.join(__dirname, 'students.json');

app.use(express.json());


function readStudents() {
    if (!fs.existsSync(dataFile)) {
        return [];
    }
    const data = fs.readFileSync(dataFile, 'utf8');
    return JSON.parse(data);
}


function writeStudents(students) {
    fs.writeFileSync(dataFile, JSON.stringify(students, null, 2));
}


app.get('/students', (req, res) => {
    const students = readStudents();
    res.json(students);
});


app.get('/students/:id', (req, res) => {
    const students = readStudents();
    const student = students.find(s => s.id == req.params.id);
    if (!student) {
        return res.status(404).json({ message: 'Student not found' });
    }
    res.json(student);
});


app.post('/students', (req, res) => {
    const students = readStudents();
    const { name, email, course } = req.body;
    if (!name || !email || !course) {
        return res.status(400).json({ message: 'Name, email, and course are required' });
    }

    const id = students.length > 0 ? Math.max(...students.map(s => s.id)) + 1 : 1;
    const newStudent = { id, name, email, course };
    students.push(newStudent);
    writeStudents(students);
    res.status(201).json(newStudent);
});


app.put('/students/:id', (req, res) => {
    const students = readStudents();
    const index = students.findIndex(s => s.id == req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }
    const { name, email, course } = req.body;
    if (!name || !email || !course) {
        return res.status(400).json({ message: 'Name, email, and course are required' });
    }
    students[index] = { id: parseInt(req.params.id), name, email, course };
    writeStudents(students);
    res.json(students[index]);
});


app.delete('/students/:id', (req, res) => {
    const students = readStudents();
    const index = students.findIndex(s => s.id == req.params.id);
    if (index === -1) {
        return res.status(404).json({ message: 'Student not found' });
    }
    const deletedStudent = students.splice(index, 1)[0];
    writeStudents(students);
    res.json(deletedStudent);
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});