const express = require('express');
const path = require('path');
const fs = require('fs');
const app = express();

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

const html = fs.readFileSync(path.join(__dirname, 'index.html'), 'utf8');

app.get('/', (req, res) => {
    res.send(html.replace('RESULT', ''));
});

app.post('/calculate-bmi', (req, res) => {
    const weight = Number(req.body.weight);
    const height = Number(req.body.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        return res.status(400).send(html.replace('RESULT', '<p style="color:red">Enter positive numbers.</p>'));
    }

    const bmi = weight / (height * height);
    let category, color;

    if (bmi < 18.5) {
        category = 'Underweight';
        color = 'lightblue';
    } else if (bmi < 25) {
        category = 'Normal weight';
        color = 'lightgreen';
    } else if (bmi < 30) {
        category = 'Overweight';
        color = 'yellow';
    } else {
        category = 'Obese';
        color = 'lightcoral';
    }

    const result = `<p style="background:${color}">BMI: ${bmi.toFixed(2)} - ${category}</p>`;
    res.send(html.replace('RESULT', result));
});

app.listen(3000, () => {
    console.log('Server running at http://localhost:3000');
});
