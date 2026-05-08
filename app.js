const express = require('express');
const app = express();

app.use(express.static('public'));
app.use(express.json());

let notes = [];

app.get('/notes', (req, res) => {
    res.json(notes);
});

app.post('/notes', (req, res) => {
    notes.push(req.body.note);
    res.json({ message: 'Added' });
});

app.delete('/notes/:id', (req, res) => {
    notes.splice(req.params.id, 1);
    res.json({ message: 'Deleted' });
});

app.listen(3000, () => {
    console.log('Server started on port 3000');
});
