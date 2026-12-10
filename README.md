# BMI Calculator

**Name:** Yerkenaz Azat
**Group:** SE-2514

## Objective
To learn routing and HTTP requests in Node.js by making a BMI calculator with Express.

## 1. Project setup
I created the project with npm init -y and installed Express.

![setup](screenshots/1-setup.png)

## 2. Middleware
express.urlencoded reads the form data. express.static serves the CSS file.

![middleware](screenshots/2-middleware.png)

## 3. Express server
The server runs on port 3000.

![server](screenshots/3-server.png)

## 4. Routes and form
GET / shows the form. POST /calculate-bmi gets weight and height and calculates BMI.

![form](screenshots/4-form.png)

## 5. BMI results
BMI = weight / (height * height). Each category has its own color.

![underweight](screenshots/5-underweight.png)
![normal](screenshots/6-normal.png)
![overweight](screenshots/7-overweight.png)
![obese](screenshots/8-obese.png)

## 6. Validation
Weight and height must be positive numbers. Otherwise a warning is shown.

![error](screenshots/9-error.png)

## Summary
In this assignment I built a BMI calculator with Node.js and Express. Also I learned how GET and POST routes work, how to read form data and how to check user input.