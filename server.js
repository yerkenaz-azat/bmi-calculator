const express=require('express');
const bmiRoutes=require('./routes/bmi');

const app=express();

app.use(express.urlencoded({extended: true}));
app.use(express.static('public'));
app.use('/', bmiRoutes);

app.listen(3000, () => {
    console.log('Server: http://localhost:3000');
});