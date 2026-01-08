const express = require('express');
const app = express();
const port = 3000;

// Set EJS as template engine
app.set('view engine', 'ejs');

// Serve static CSS files
app.use(express.static('public'));

// Custom middleware to restrict access during working hours
function workingHours(req, res, next) {
    const now = new Date();
    const day = now.getDay(); // 0=Sunday, 1=Monday,...6=Saturday
    const hour = now.getHours();

    if (day >= 1 && day <= 5 && hour >= 9 && hour < 17) {
        next(); // Within working hours
    } else {
        res.send('<h1>Sorry, the website is only available Monday to Friday from 9am to 5pm.</h1>');
    }
}

// Apply middleware to all routes
app.use(workingHours);

// Routes
app.get('/', (req, res) => {
    res.render('home');
});

app.get('/services', (req, res) => {
    res.render('services');
});

app.get('/contact', (req, res) => {
    res.render('contact');
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});
