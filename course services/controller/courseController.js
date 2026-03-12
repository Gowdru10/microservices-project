const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../data/courses.json');

// Get all courses
const getCourses = (req, res) => {
    const courses = JSON.parse(fs.readFileSync(dataPath));
    res.json(courses);
};

// Get course by ID
const getCourseById = (req, res) => {
    const courses = JSON.parse(fs.readFileSync(dataPath));

    const course = courses.find(c => c.id == req.params.id);

    if (course) {
        res.json(course);
    } else {
        res.status(404).json({ message: "Course not found" });
    }
};

module.exports = {
    getCourses,
    getCourseById
};