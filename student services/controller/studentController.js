const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/students.json');

const getStudents = (req, res) => {
    const students = JSON.parse(fs.readFileSync(dataPath));
    res.json(students);
};

const getStudentById = (req, res) => {
    const students = JSON.parse(fs.readFileSync(dataPath));
    const student = students.find(s => s.id == req.params.id);

    if(student){
        res.json(student);
    }else{
        res.status(404).json({message:"Student not found"});
    }
};

module.exports = {
    getStudents,
    getStudentById
};