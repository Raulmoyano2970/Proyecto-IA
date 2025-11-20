/* ---------------- app.js ---------------- */
// app.js - punto de entrada
const express = require('express');
const tasksRouter = require('./routes/tasks');


const app = express();
app.use(express.json());


app.use('/tasks', tasksRouter);


// manejador 404
app.use((req, res) => {
res.status(404).json({ error: 'Not found' });
});


const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server listening on port ${PORT}`));