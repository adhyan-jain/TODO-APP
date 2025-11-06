const express  = require('express')
const mongoose = require('mongoose')
const cors = require('cors')

const app = express()
const PORT = 5000;

app.use(cors());
app.use(express.json());

mongoose.connect('mongodb://localhost:27017/todoapp', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
});


app.get('/api/tasks', async (req, res) => {
    try {
        const tasks = await Task.find().sort({createdAt: -1});
        res.json(tasks);
    }
    catch(error) {
        res.status(500)
    }
});



