const express = require('express');

const app = express();

const courseRoutes = require('./routes/courseRoutes');

app.use(express.json());

app.use('/api', courseRoutes);

app.listen(5000, () => {
    console.log("Course Service running on port 5000");
});