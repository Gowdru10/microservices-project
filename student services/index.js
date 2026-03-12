const express = require('express');
const app = express();

const studentRoutes = require('./routes/studentRoutes');

app.use(express.json());
app.use('/api', studentRoutes);

app.listen(4000, () => {
    console.log("Student Service running on port 4000");
});