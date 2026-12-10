const express=require('express');
const router=express.Router();

function showPage(message, color, weight='', height='') {
  return `
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>BMI Calculator</title>
    <link rel="stylesheet" href="/style.css">

    <h1>BMI Calculator</h1>
    <form action="/calculate-bmi" method="POST" novalidate>
      <input type="number" name="weight" value="${weight}" placeholder="Weight (kg)" step="any" min="0.1" required>
      <input type="number" name="height" value="${height}" placeholder="Height (m), e.g. 1.65" step="any" min="0.1" required>
      <button>Calculate</button>
    </form>
    <p class="${color}">${message}</p>
  `;
}

router.get('/', (req, res) => {
    res.send(showPage('', ''));
});

router.post('/calculate-bmi', (req, res) => {
    const weight=Number(req.body.weight);
    const height=Number(req.body.height);

    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <=0 || height <=0) {
        return res.send(showPage('Please enter positive numbers', 'red', weight || '', height || ''));
    }

    const bmi=weight/(height*height);
    let category;
    let color;

    if (bmi<18.5) {
        category='Underweight';
        color='blue';
    } else if (bmi<25) {
        category='Normal weight';
        color='green';
    } else if (bmi<30) {
        category='Overweight';
        color='yellow';
    } else {
        category='Obese';
        color='red';
    }

    res.send(showPage(`Your BMI is ${bmi.toFixed(1)}: ${category}`, color, weight, height));
});

module.exports=router;