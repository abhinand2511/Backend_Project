const express = require('express');

const app = express();

const PORT = 8080;

let data = ['abhi'];

app.use(express.json());

app.get('/',(req, res) => {
    res.send(`${JSON.stringify(data)}` );
})

app.post('/', (req, res) => {
    const newEntry = req.body;
    data.push(newEntry.name);
    res.send("data added successfully");
})

app.delete('/',(req, res) => {
    data.pop();
    res.send("deleted data successfully");
})

app.listen(PORT, () => {
    console.log(`Server up at ${PORT}`);
})